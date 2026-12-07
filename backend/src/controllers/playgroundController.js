const API = require('../models/API');
const APIEndpoint = require('../models/APIEndpoint');
const Subscription = require('../models/Subscription');
const APIKey = require('../models/APIKey');
const UsageLog = require('../models/UsageLog');
const crypto = require('crypto');
const net = require('net');
const axios = require('axios');
const asyncHandler = require('../utils/asyncHandler');

const hashKey = (key) => crypto.createHash('sha256').update(key).digest('hex');

const ALLOWED_METHODS = new Set(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS']);
const BLOCKED_FORWARD_HEADERS = new Set([
  'host',
  'cookie',
  'authorization',
  'content-length',
  'connection',
  'transfer-encoding',
  'x-forwarded-for',
  'x-forwarded-host',
  'x-real-ip',
]);

/**
 * Checks whether an IPv4 address falls inside loopback, private, link-local, or reserved ranges.
 */
const isPrivateIPv4 = (ip) => {
  const parts = ip.split('.').map((n) => Number(n));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
  if (a >= 224) return true; // multicast / reserved
  return false;
};

/**
 * Checks whether a hostname or IP literal targets localhost or internal/private networks.
 */
const isPrivateOrLoopbackHost = (hostname) => {
  if (!hostname) return true;
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host === 'metadata.google.internal'
  ) {
    return true;
  }
  const ipVersion = net.isIP(host);
  if (ipVersion === 4) {
    return isPrivateIPv4(host);
  }
  if (ipVersion === 6) {
    const normalized = host.toLowerCase();
    if (normalized === '::1' || normalized === '::') return true;
    if (normalized.startsWith('fe80:') || normalized.startsWith('fc') || normalized.startsWith('fd')) return true;
    if (normalized.startsWith('::ffff:')) {
      return isPrivateIPv4(normalized.slice(7));
    }
  }
  return false;
};

/**
 * Validates and resolves a safe upstream URL for playground proxying without path traversal or SSRF.
 */
const resolveSafeTargetUrl = (baseUrl, reqPath) => {
  if (typeof baseUrl !== 'string' || typeof reqPath !== 'string') return null;
  let parsedBase;
  try {
    parsedBase = new URL(baseUrl);
  } catch {
    return null;
  }
  if (parsedBase.protocol !== 'http:' && parsedBase.protocol !== 'https:') return null;
  if (parsedBase.username || parsedBase.password) return null;
  if (isPrivateOrLoopbackHost(parsedBase.hostname)) return null;

  const cleanRel = reqPath.replace(/^\/+/, '');
  const baseWithSlash = parsedBase.href.endsWith('/') ? parsedBase.href : `${parsedBase.href}/`;
  let resolved;
  try {
    resolved = new URL(cleanRel, baseWithSlash);
  } catch {
    return null;
  }
  if (resolved.origin !== parsedBase.origin) return null;
  const basePathPrefix = parsedBase.pathname.endsWith('/') ? parsedBase.pathname : `${parsedBase.pathname}/`;
  if (!resolved.pathname.startsWith(basePathPrefix)) return null;

  return resolved.toString();
};

/**
 * Filters caller-supplied headers to prevent host/cookie/forwarding header spoofing.
 */
const sanitizeForwardHeaders = (rawHeaders) => {
  if (!rawHeaders || typeof rawHeaders !== 'object' || Array.isArray(rawHeaders)) return {};
  const clean = {};
  for (const [k, v] of Object.entries(rawHeaders)) {
    if (typeof k !== 'string' || BLOCKED_FORWARD_HEADERS.has(k.toLowerCase())) continue;
    if (typeof v === 'string' || typeof v === 'number') {
      clean[k] = String(v);
    }
  }
  return clean;
};

// @route   POST /api/playground/execute
// @access  Public or Protected
exports.executePlaygroundRequest = asyncHandler(async (req, res) => {
  const { apiId, endpointId, method = 'GET', path, headers = {}, parameters = {}, body = null, apiKey } = req.body;

  if (!apiId || typeof apiId !== 'string') {
    return res.status(400).json({ success: false, message: 'API ID is required' });
  }

  const normalizedMethod = typeof method === 'string' ? method.trim().toUpperCase() : 'GET';
  if (!ALLOWED_METHODS.has(normalizedMethod)) {
    return res.status(400).json({ success: false, message: 'Unsupported HTTP method' });
  }

  if (path !== undefined && path !== null && typeof path !== 'string') {
    return res.status(400).json({ success: false, message: 'Request path must be a string' });
  }

  if (apiKey !== undefined && apiKey !== null && typeof apiKey !== 'string') {
    return res.status(400).json({ success: false, message: 'API Key must be a string' });
  }

  const api = await API.findById(apiId);
  if (!api) {
    return res.status(404).json({ success: false, message: 'API not found' });
  }

  // Find user if authenticated
  const user = req.user;

  // If user is authenticated, check subscription quota
  let activeSub = null;
  if (user) {
    activeSub = await Subscription.findOne({ user: user._id, api: api._id, status: 'active' });
    if (activeSub) {
      if (activeSub.currentPeriodUsage >= activeSub.currentPeriodLimit) {
        return res.status(429).json({
          success: false,
          message: 'API usage limit exceeded for your current subscription plan. Please upgrade your plan.',
        });
      }
    }
  }

  // If API Key provided, validate it
  let validKeyDoc = null;
  if (typeof apiKey === 'string' && apiKey.trim()) {
    const hashed = hashKey(apiKey.trim());
    validKeyDoc = await APIKey.findOne({ keyHash: hashed, status: 'active' });
    if (!validKeyDoc) {
      return res.status(401).json({ success: false, message: 'Invalid or revoked API Key' });
    }
  }

  let endpointDoc = null;
  if (endpointId) {
    endpointDoc = await APIEndpoint.findById(endpointId);
  } else if (path) {
    endpointDoc = await APIEndpoint.findOne({ api: api._id, path });
  }

  const startTime = Date.now();
  let statusCode = 200;
  let statusText = 'OK';
  let responseData = null;
  let responseHeaders = {
    'content-type': 'application/json',
    'x-powered-by': 'NexusAPI-Gateway/1.0',
    'x-rate-limit-limit': activeSub ? activeSub.currentPeriodLimit : 100,
    'x-rate-limit-remaining': activeSub ? Math.max(0, activeSub.currentPeriodLimit - activeSub.currentPeriodUsage - 1) : 99,
  };

  // Check if live request should be proxied safely
  const isRealExternalUrl =
    typeof api.baseUrl === 'string' &&
    /^https?:\/\//i.test(api.baseUrl) &&
    !api.baseUrl.includes('example.com');

  if (isRealExternalUrl && path) {
    const safeUrl = resolveSafeTargetUrl(api.baseUrl, path);
    if (!safeUrl) {
      return res.status(400).json({
        success: false,
        message: 'Blocked unsafe upstream URL or path traversal attempt',
      });
    }

    try {
      const forwardHeaders = sanitizeForwardHeaders(headers);
      if (validKeyDoc) {
        forwardHeaders['Authorization'] = `Bearer ${apiKey.trim()}`;
      }

      const response = await axios({
        method: normalizedMethod,
        url: safeUrl,
        headers: forwardHeaders,
        params: parameters,
        data: body,
        timeout: 5000,
        maxRedirects: 0,
      });

      statusCode = response.status;
      statusText = response.statusText || 'OK';
      responseData = response.data;
      responseHeaders = { ...responseHeaders, ...response.headers };
    } catch (err) {
      if (err.response) {
        statusCode = err.response.status;
        statusText = err.response.statusText;
        responseData = err.response.data;
      } else {
        statusCode = 502;
        statusText = 'Bad Gateway';
        responseData = { error: 'Upstream server unreachable', details: err.message };
      }
    }
  } else {
    // Return high-fidelity realistic response from endpoint or simulated mock
    if (endpointDoc && endpointDoc.mockResponse) {
      responseData = JSON.parse(JSON.stringify(endpointDoc.mockResponse));
      // Inject query parameters into response data for realistic demonstration
      if (parameters && Object.keys(parameters).length > 0) {
        if (typeof responseData === 'object' && responseData !== null) {
          responseData.query = parameters;
        }
      }
    } else {
      responseData = {
        success: true,
        message: `Response from ${api.name} [${normalizedMethod} ${path || '/default'}]`,
        data: {
          timestamp: new Date().toISOString(),
          requestedParameters: parameters,
          payload: body,
        },
      };
    }

    // Add realistic simulated delay between 35ms and 110ms
    const delay = Math.floor(Math.random() * 75) + 35;
    await new Promise((resolve) => setTimeout(resolve, delay));
  }

  const responseTimeMs = Date.now() - startTime;

  // Record usage metrics if user or key is present
  const loggingUserId = user ? user._id : (validKeyDoc ? validKeyDoc.user : null);

  if (loggingUserId) {
    await UsageLog.create({
      user: loggingUserId,
      api: api._id,
      endpoint: endpointDoc ? endpointDoc._id : null,
      endpointPath: path || (endpointDoc ? endpointDoc.path : '/default'),
      method: normalizedMethod,
      statusCode,
      responseTimeMs,
      ipAddress: req.ip || '127.0.0.1',
      userAgent: req.headers['user-agent'] || 'API-Playground/1.0',
    });

    // Update API metrics
    const isSuccess = statusCode >= 200 && statusCode < 400;
    await API.findByIdAndUpdate(api._id, {
      $inc: {
        totalCalls: 1,
        successCalls: isSuccess ? 1 : 0,
        errorCalls: isSuccess ? 0 : 1,
      },
    });

    // Update Subscription usage
    if (activeSub) {
      await Subscription.findByIdAndUpdate(activeSub._id, {
        $inc: { currentPeriodUsage: 1 },
      });
    }

    // Update APIKey usage
    if (validKeyDoc) {
      await APIKey.findByIdAndUpdate(validKeyDoc._id, {
        $inc: { usageCount: 1 },
        lastUsedAt: new Date(),
      });
    }
  }

  res.status(200).json({
    success: true,
    statusCode,
    statusText,
    responseTimeMs,
    headers: responseHeaders,
    data: responseData,
  });
});

exports._internal = {
  isPrivateIPv4,
  isPrivateOrLoopbackHost,
  resolveSafeTargetUrl,
  sanitizeForwardHeaders,
};
