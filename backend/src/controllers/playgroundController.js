const API = require('../models/API');
const APIEndpoint = require('../models/APIEndpoint');
const Subscription = require('../models/Subscription');
const APIKey = require('../models/APIKey');
const UsageLog = require('../models/UsageLog');
const crypto = require('crypto');
const axios = require('axios');
const asyncHandler = require('../utils/asyncHandler');

const hashKey = (key) => crypto.createHash('sha256').update(key).digest('hex');

// @route   POST /api/playground/execute
// @access  Public or Protected
exports.executePlaygroundRequest = asyncHandler(async (req, res) => {
  const { apiId, endpointId, method = 'GET', path, headers = {}, parameters = {}, body = null, apiKey } = req.body;

  if (!apiId) {
    return res.status(400).json({ success: false, message: 'API ID is required' });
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
  if (apiKey && apiKey.trim()) {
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

  // Check if live request should be proxied
  const isRealExternalUrl = api.baseUrl && api.baseUrl.startsWith('http') && !api.baseUrl.includes('example.com');

  if (isRealExternalUrl && path) {
    try {
      const fullUrl = `${api.baseUrl.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
      const forwardHeaders = { ...headers };
      if (validKeyDoc) {
        forwardHeaders['Authorization'] = `Bearer ${apiKey}`;
      }

      const response = await axios({
        method: method || 'GET',
        url: fullUrl,
        headers: forwardHeaders,
        params: parameters,
        data: body,
        timeout: 5000,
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
        message: `Response from ${api.name} [${method} ${path || '/default'}]`,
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
      method,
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
