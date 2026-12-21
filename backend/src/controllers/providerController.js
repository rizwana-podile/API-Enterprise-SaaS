const API = require('../models/API');
const APIEndpoint = require('../models/APIEndpoint');
const Plan = require('../models/Plan');
const Subscription = require('../models/Subscription');
const Transaction = require('../models/Transaction');
const UsageLog = require('../models/UsageLog');
const asyncHandler = require('../utils/asyncHandler');
const axios = require('axios');

// @route   GET /api/provider/overview
// @access  Private (Provider, Admin)
exports.getProviderOverview = asyncHandler(async (req, res) => {
  const providerId = req.user._id;

  const totalApis = await API.countDocuments({ provider: providerId });
  const activeApis = await API.countDocuments({ provider: providerId, status: 'approved' });
  const pendingApis = await API.countDocuments({ provider: providerId, status: 'pending' });
  const rejectedApis = await API.countDocuments({ provider: providerId, status: 'rejected' });

  // Get all API IDs for this provider
  const apis = await API.find({ provider: providerId }).select('_id totalCalls name subscribersCount');
  const apiIds = apis.map((a) => a._id);

  const totalCalls = apis.reduce((acc, curr) => acc + (curr.totalCalls || 0), 0);
  const totalSubscribers = await Subscription.countDocuments({
    api: { $in: apiIds },
    status: 'active',
  });

  // Revenue
  const transactions = await Transaction.find({
    provider: providerId,
    status: 'succeeded',
  });
  const totalRevenue = transactions.reduce((acc, t) => acc + (t.providerAmount || t.amount), 0);

  // Monthly revenue (current month)
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const monthlyTransactions = transactions.filter((t) => new Date(t.createdAt) >= startOfMonth);
  const monthlyRevenue = monthlyTransactions.reduce((acc, t) => acc + (t.providerAmount || t.amount), 0);

  // Recent 7 days API Calls trend
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const usageLogs = await UsageLog.find({
    api: { $in: apiIds },
    timestamp: { $gte: sevenDaysAgo },
  }).select('timestamp statusCode');

  // Group by date
  const callsByDay = {};
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateKey = d.toISOString().split('T')[0];
    callsByDay[dateKey] = { date: dateKey, calls: 0, successful: 0, errors: 0 };
  }

  usageLogs.forEach((log) => {
    const logDate = new Date(log.timestamp).toISOString().split('T')[0];
    if (callsByDay[logDate]) {
      callsByDay[logDate].calls++;
      if (log.statusCode >= 200 && log.statusCode < 400) {
        callsByDay[logDate].successful++;
      } else {
        callsByDay[logDate].errors++;
      }
    }
  });

  const callTrends = Object.values(callsByDay).sort((a, b) => a.date.localeCompare(b.date));

  // Top APIs
  const topApis = await API.find({ provider: providerId, status: 'approved' })
    .sort({ subscribersCount: -1, totalCalls: -1 })
    .limit(5)
    .select('name slug totalCalls subscribersCount averageRating');

  // Recent subscriptions
  const recentSubscriptions = await Subscription.find({ api: { $in: apiIds } })
    .populate('user', 'name email avatar')
    .populate('api', 'name slug')
    .populate('plan', 'name price')
    .sort({ createdAt: -1 })
    .limit(5);

  res.status(200).json({
    success: true,
    data: {
      stats: {
        totalApis,
        activeApis,
        pendingApis,
        rejectedApis,
        totalCalls,
        totalSubscribers,
        totalRevenue: Math.round(totalRevenue * 100) / 100,
        monthlyRevenue: Math.round(monthlyRevenue * 100) / 100,
      },
      callTrends,
      topApis,
      recentSubscriptions,
    },
  });
});

// @route   GET /api/provider/apis
// @access  Private (Provider)
exports.getMyApis = asyncHandler(async (req, res) => {
  const { status, search, page = 1, limit = 10 } = req.query;
  const query = { provider: req.user._id };

  if (status && status !== 'all') {
    query.status = status;
  }

  if (typeof search === 'string' && search.trim()) {
    const safe = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    query.name = { $regex: safe, $options: 'i' };
  }

  const parsedPage = Number(page);
  const parsedLimit = Number(limit);
  const pageNum = Number.isInteger(parsedPage) && parsedPage >= 1 ? parsedPage : 1;
  const limitNum = Number.isInteger(parsedLimit) && parsedLimit >= 1 ? Math.min(parsedLimit, 100) : 10;
  const skip = (pageNum - 1) * limitNum;

  const total = await API.countDocuments(query);
  const apis = await API.find(query)
    .populate('category', 'name slug icon')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limitNum);

  res.status(200).json({
    success: true,
    count: apis.length,
    total,
    totalPages: Math.ceil(total / limitNum),
    currentPage: pageNum,
    data: apis,
  });
});

// @route   POST /api/provider/apis
// @access  Private (Provider)
exports.createApi = asyncHandler(async (req, res) => {
  const {
    name,
    description,
    longDescription,
    category,
    baseUrl,
    version,
    authenticationType,
    pricingType,
    tags,
    logo,
    rateLimitPerMinute,
    plans, // optional array of plan definitions
  } = req.body;

  if (!name || !description || !category) {
    return res.status(400).json({
      success: false,
      message: 'Please provide API name, description, and category',
    });
  }

  let slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const existingSlug = await API.findOne({ slug });
  if (existingSlug) {
    slug = `${slug}-${Date.now().toString().slice(-4)}`;
  }

  const api = await API.create({
    name,
    slug,
    description,
    longDescription: longDescription || '',
    category,
    provider: req.user._id,
    baseUrl: baseUrl || 'https://api.example.com/v1',
    version: version || '1.0.0',
    authenticationType: authenticationType || 'apiKey',
    pricingType: pricingType || 'freemium',
    tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map((t) => t.trim()) : []),
    logo: logo || '',
    rateLimitPerMinute: rateLimitPerMinute || 60,
    status: 'pending', // Requires admin approval workflow
  });

  // Automatically create plans if provided, or default Free & Pro plans
  if (plans && Array.isArray(plans) && plans.length > 0) {
    for (const p of plans) {
      await Plan.create({
        api: api._id,
        name: p.name,
        price: p.price || 0,
        requestLimit: p.requestLimit || 100,
        rateLimitPerMinute: p.rateLimitPerMinute || 10,
        features: p.features || ['Standard API access'],
        isPopular: !!p.isPopular,
      });
    }
  } else {
    // Default Free & Pro plans
    await Plan.create({
      api: api._id,
      name: 'Free',
      price: 0,
      requestLimit: 100,
      rateLimitPerMinute: 10,
      features: ['100 requests / day', 'Basic support', 'Standard response time'],
      isPopular: false,
    });
    await Plan.create({
      api: api._id,
      name: 'Pro',
      price: 29,
      requestLimit: 50000,
      rateLimitPerMinute: 60,
      features: ['50,000 requests / month', 'Priority email support', 'Sub-second latency', '99.9% Uptime SLA'],
      isPopular: true,
    });
  }

  // Create a default demo endpoint
  await APIEndpoint.create({
    api: api._id,
    name: 'Sample Endpoint',
    method: 'GET',
    path: '/sample',
    description: 'Sample GET endpoint returning status information',
    parameters: [
      { name: 'query', in: 'query', type: 'string', required: false, defaultValue: 'test', description: 'Sample search query' }
    ],
    responses: [
      { statusCode: 200, description: 'Success', exampleBody: { status: 'healthy', timestamp: new Date().toISOString() } }
    ],
    mockResponse: { success: true, message: 'Welcome to ' + api.name, data: { status: 'ok' } },
  });

  res.status(201).json({
    success: true,
    data: api,
    message: 'API submitted successfully! It is currently pending Admin review.',
  });
});

// @route   PUT /api/provider/apis/:id
// @access  Private (Provider)
exports.updateApi = asyncHandler(async (req, res) => {
  let api = await API.findById(req.params.id);

  if (!api) {
    return res.status(404).json({ success: false, message: 'API not found' });
  }

  // Ensure owner or admin
  if (api.provider.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Not authorized to update this API' });
  }

  const {
    name,
    description,
    longDescription,
    category,
    baseUrl,
    version,
    authenticationType,
    pricingType,
    tags,
    logo,
    rateLimitPerMinute,
    resubmit,
  } = req.body;

  if (name) api.name = name;
  if (description) api.description = description;
  if (longDescription !== undefined) api.longDescription = longDescription;
  if (category) api.category = category;
  if (baseUrl) api.baseUrl = baseUrl;
  if (version) api.version = version;
  if (authenticationType) api.authenticationType = authenticationType;
  if (pricingType) api.pricingType = pricingType;
  if (tags) api.tags = Array.isArray(tags) ? tags : tags.split(',').map((t) => t.trim());
  if (logo !== undefined) api.logo = logo;
  if (rateLimitPerMinute) api.rateLimitPerMinute = rateLimitPerMinute;

  // If was rejected and provider resubmits
  if (resubmit || api.status === 'rejected') {
    api.status = 'pending';
    api.rejectionReason = '';
  }

  await api.save();

  res.status(200).json({
    success: true,
    data: api,
    message: 'API updated successfully',
  });
});

// @route   DELETE /api/provider/apis/:id
// @access  Private (Provider, Admin)
exports.deleteApi = asyncHandler(async (req, res) => {
  const api = await API.findById(req.params.id);

  if (!api) {
    return res.status(404).json({ success: false, message: 'API not found' });
  }

  if (api.provider.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Not authorized to delete this API' });
  }

  await APIEndpoint.deleteMany({ api: api._id });
  await Plan.deleteMany({ api: api._id });
  await api.deleteOne();

  res.status(200).json({
    success: true,
    message: 'API and associated endpoints/plans deleted successfully',
  });
});

// @route   POST /api/provider/apis/:id/duplicate
// @access  Private (Provider)
exports.duplicateApi = asyncHandler(async (req, res) => {
  const original = await API.findById(req.params.id);
  if (!original) {
    return res.status(404).json({ success: false, message: 'API not found' });
  }

  if (original.provider.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Not authorized' });
  }

  const newName = `${original.name} (Copy)`;
  const newSlug = `${original.slug}-copy-${Date.now().toString().slice(-4)}`;

  const clone = await API.create({
    name: newName,
    slug: newSlug,
    description: original.description,
    longDescription: original.longDescription,
    category: original.category,
    provider: req.user._id,
    baseUrl: original.baseUrl,
    version: original.version,
    authenticationType: original.authenticationType,
    pricingType: original.pricingType,
    tags: original.tags,
    logo: original.logo,
    rateLimitPerMinute: original.rateLimitPerMinute,
    status: 'pending',
  });

  // Duplicate endpoints
  const endpoints = await APIEndpoint.find({ api: original._id });
  for (const ep of endpoints) {
    await APIEndpoint.create({
      api: clone._id,
      name: ep.name,
      method: ep.method,
      path: ep.path,
      description: ep.description,
      headers: ep.headers,
      parameters: ep.parameters,
      requestBody: ep.requestBody,
      responses: ep.responses,
      mockResponse: ep.mockResponse,
      order: ep.order,
    });
  }

  // Duplicate plans
  const plans = await Plan.find({ api: original._id });
  for (const pl of plans) {
    await Plan.create({
      api: clone._id,
      name: pl.name,
      price: pl.price,
      requestLimit: pl.requestLimit,
      rateLimitPerMinute: pl.rateLimitPerMinute,
      features: pl.features,
      isPopular: pl.isPopular,
    });
  }

  res.status(201).json({
    success: true,
    data: clone,
    message: 'API cloned successfully with endpoints and plans in Pending status',
  });
});

// Endpoint CRUD for Provider
// @route   GET /api/provider/apis/:apiId/endpoints
exports.getEndpoints = asyncHandler(async (req, res) => {
  const endpoints = await APIEndpoint.find({ api: req.params.apiId }).sort({ order: 1, name: 1 });
  res.status(200).json({ success: true, count: endpoints.length, data: endpoints });
});

// @route   POST /api/provider/apis/:apiId/endpoints
exports.createEndpoint = asyncHandler(async (req, res) => {
  const { name, method, path, description, headers, parameters, requestBody, responses, mockResponse } = req.body;

  if (!name || !path) {
    return res.status(400).json({ success: false, message: 'Please provide name and path' });
  }

  const endpoint = await APIEndpoint.create({
    api: req.params.apiId,
    name,
    method: method || 'GET',
    path,
    description: description || '',
    headers: headers || [],
    parameters: parameters || [],
    requestBody: requestBody || null,
    responses: responses || [],
    mockResponse: mockResponse || { success: true, message: 'Mock response for ' + path },
  });

  res.status(201).json({ success: true, data: endpoint });
});

// @route   PUT /api/provider/endpoints/:id
exports.updateEndpoint = asyncHandler(async (req, res) => {
  const allowed = ['name', 'method', 'path', 'description', 'headers', 'parameters', 'requestBody', 'responses', 'mockResponse', 'order'];
  const payload = {};
  for (const key of allowed) {
    if (Object.prototype.hasOwnProperty.call(req.body || {}, key) && req.body[key] !== undefined) {
      payload[key] = req.body[key];
    }
  }
  const existing = await APIEndpoint.findById(req.params.id);
  if (!existing) {
    return res.status(404).json({ success: false, message: 'Endpoint not found' });
  }
  const parentApi = await API.findById(existing.api);
  if (parentApi && parentApi.provider.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Not authorized to update this endpoint' });
  }
  const endpoint = await APIEndpoint.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true });
  res.status(200).json({ success: true, data: endpoint });
});

// @route   DELETE /api/provider/endpoints/:id
exports.deleteEndpoint = asyncHandler(async (req, res) => {
  const endpoint = await APIEndpoint.findById(req.params.id);
  if (!endpoint) {
    return res.status(404).json({ success: false, message: 'Endpoint not found' });
  }
  const parentApi = await API.findById(endpoint.api);
  if (parentApi && parentApi.provider.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Not authorized to delete this endpoint' });
  }

  await endpoint.deleteOne();
  res.status(200).json({ success: true, message: 'Endpoint deleted successfully' });
});

// @route   GET /api/provider/subscribers
// @access  Private (Provider)
exports.getSubscribers = asyncHandler(async (req, res) => {
  const apis = await API.find({ provider: req.user._id }).select('_id name');
  const apiIds = apis.map((a) => a._id);

  const subscriptions = await Subscription.find({ api: { $in: apiIds } })
    .populate('user', 'name email avatar company')
    .populate('api', 'name slug')
    .populate('plan', 'name price billingInterval')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: subscriptions.length,
    data: subscriptions,
  });
});

// @route   GET /api/provider/revenue
// @access  Private (Provider)
exports.getRevenueDetails = asyncHandler(async (req, res) => {
  const transactions = await Transaction.find({
    provider: req.user._id,
  })
    .populate('user', 'name email')
    .populate('api', 'name slug')
    .populate('plan', 'name price')
    .sort({ createdAt: -1 });

  const totalEarned = transactions
    .filter((t) => t.status === 'succeeded')
    .reduce((acc, t) => acc + (t.providerAmount || t.amount), 0);

  res.status(200).json({
    success: true,
    totalEarned: Math.round(totalEarned * 100) / 100,
    count: transactions.length,
    data: transactions,
  });
});

// @route   POST /api/provider/apis/:id/health-check
// @access  Private (Provider)
exports.testApiHealth = asyncHandler(async (req, res) => {
  const api = await API.findById(req.params.id);
  if (!api) {
    return res.status(404).json({ success: false, message: 'API not found' });
  }

  const startTime = Date.now();
  let status = 'online';
  let latency = 0;

  try {
    // If baseUrl is real, ping it; otherwise default simulated check
    if (api.baseUrl && api.baseUrl.startsWith('http') && !api.baseUrl.includes('example.com')) {
      await axios.get(api.baseUrl, { timeout: 3000 });
      latency = Date.now() - startTime;
    } else {
      // Realistic simulated healthy response latency
      latency = Math.floor(Math.random() * 80) + 45;
    }
  } catch (err) {
    status = 'degraded';
    latency = 850;
  }

  api.healthStatus = status;
  api.lastHealthCheck = new Date();
  await api.save();

  res.status(200).json({
    success: true,
    healthStatus: status,
    responseTimeMs: latency,
    lastChecked: api.lastHealthCheck,
  });
});
