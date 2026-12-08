const API = require('../models/API');
const APIEndpoint = require('../models/APIEndpoint');
const APIKey = require('../models/APIKey');
const Subscription = require('../models/Subscription');
const UsageLog = require('../models/UsageLog');
const crypto = require('crypto');
const asyncHandler = require('../utils/asyncHandler');

const hashKey = (key) => crypto.createHash('sha256').update(key).digest('hex');

// @route   ALL /api/v1/gateway/:apiSlug/*
// @access  Public with X-API-Key header
exports.handleGatewayRequest = asyncHandler(async (req, res) => {
  const { apiSlug } = req.params;
  const candidateKey = req.headers['x-api-key'] ?? req.query.apiKey;
  const rawKey = typeof candidateKey === 'string' ? candidateKey.trim() : '';

  if (!rawKey) {
    return res.status(401).json({
      success: false,
      message: 'API Key missing or invalid format. Provide a single string via "x-api-key" header.',
    });
  }

  const keyHash = hashKey(rawKey);
  const keyDoc = await APIKey.findOne({ keyHash, status: 'active' }).populate('user');

  if (!keyDoc || !keyDoc.user || keyDoc.user.status === 'suspended') {
    return res.status(401).json({
      success: false,
      message: 'Invalid, revoked, or suspended API Key',
    });
  }

  const api = await API.findOne({ slug: apiSlug, status: 'approved' });
  if (!api) {
    return res.status(404).json({
      success: false,
      message: `API "${apiSlug}" not found or not active`,
    });
  }

  // Check Subscription
  const subscription = await Subscription.findOne({
    user: keyDoc.user._id,
    api: api._id,
    status: 'active',
  });

  if (!subscription) {
    return res.status(403).json({
      success: false,
      message: `You do not have an active subscription for "${api.name}". Please subscribe on the marketplace.`,
    });
  }

  // Enforce Rate Limit Quota
  if (subscription.currentPeriodUsage >= subscription.currentPeriodLimit) {
    return res.status(429).json({
      success: false,
      message: 'API usage limit exceeded for your current plan tier.',
    });
  }

  const startTime = Date.now();
  const subPath = '/' + (req.params[0] || '');
  const method = req.method;

  // Find matching endpoint
  const endpoint = await APIEndpoint.findOne({ api: api._id, path: subPath });
  const responseData = endpoint && endpoint.mockResponse ? endpoint.mockResponse : {
    success: true,
    api: api.name,
    path: subPath,
    method,
    timestamp: new Date().toISOString(),
    query: req.query,
  };

  const responseTimeMs = Date.now() - startTime + Math.floor(Math.random() * 40 + 20);

  // Record usage
  await UsageLog.create({
    user: keyDoc.user._id,
    api: api._id,
    endpoint: endpoint ? endpoint._id : null,
    endpointPath: subPath,
    method,
    statusCode: 200,
    responseTimeMs,
    ipAddress: req.ip,
    userAgent: req.headers['user-agent'] || 'API-Gateway-Client',
  });

  // Update counters
  await API.findByIdAndUpdate(api._id, {
    $inc: { totalCalls: 1, successCalls: 1 },
  });
  await Subscription.findByIdAndUpdate(subscription._id, {
    $inc: { currentPeriodUsage: 1 },
  });
  await APIKey.findByIdAndUpdate(keyDoc._id, {
    $inc: { usageCount: 1 },
    lastUsedAt: new Date(),
  });

  res.set({
    'X-RateLimit-Limit': subscription.currentPeriodLimit,
    'X-RateLimit-Remaining': Math.max(0, subscription.currentPeriodLimit - subscription.currentPeriodUsage - 1),
    'X-Response-Time-Ms': responseTimeMs,
  });

  res.status(200).json(responseData);
});
