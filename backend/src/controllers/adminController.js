const User = require('../models/User');
const API = require('../models/API');
const Category = require('../models/Category');
const Subscription = require('../models/Subscription');
const Transaction = require('../models/Transaction');
const UsageLog = require('../models/UsageLog');
const Report = require('../models/Report');
const Review = require('../models/Review');
const Notification = require('../models/Notification');
const PlatformSetting = require('../models/PlatformSetting');
const asyncHandler = require('../utils/asyncHandler');

const ALLOWED_ROLES = new Set(['consumer', 'provider', 'admin']);
const ALLOWED_STATUSES = new Set(['active', 'suspended']);
const MAX_ADMIN_LIMIT = 100;
const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// @route   GET /api/admin/overview
// @access  Private (Admin)
exports.getAdminOverview = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalProviders = await User.countDocuments({ role: 'provider' });
  const totalConsumers = await User.countDocuments({ role: 'consumer' });

  const totalApis = await API.countDocuments();
  const pendingApis = await API.countDocuments({ status: 'pending' });
  const approvedApis = await API.countDocuments({ status: 'approved' });
  const rejectedApis = await API.countDocuments({ status: 'rejected' });

  const totalSubscriptions = await Subscription.countDocuments({ status: 'active' });
  const totalReports = await Report.countDocuments({ status: 'pending' });

  const transactions = await Transaction.find({ status: 'succeeded' });
  const totalPlatformVolume = transactions.reduce((acc, t) => acc + t.amount, 0);
  const totalPlatformRevenue = transactions.reduce((acc, t) => acc + (t.platformFee || t.amount * 0.1), 0);

  const totalCalls = await UsageLog.countDocuments();

  // Recent 5 registrations
  const recentUsers = await User.find()
    .select('name email role status createdAt')
    .sort({ createdAt: -1 })
    .limit(5);

  // Recent 5 transactions
  const recentTransactions = await Transaction.find()
    .populate('user', 'name email')
    .populate('api', 'name slug')
    .sort({ createdAt: -1 })
    .limit(5);

  // 7-day volume trends
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const usageLogs = await UsageLog.find({ timestamp: { $gte: sevenDaysAgo } }).select('timestamp');
  const callsByDay = {};
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateKey = d.toISOString().split('T')[0];
    callsByDay[dateKey] = { date: dateKey, calls: 0, revenue: 0 };
  }

  usageLogs.forEach((log) => {
    const dateKey = new Date(log.timestamp).toISOString().split('T')[0];
    if (callsByDay[dateKey]) {
      callsByDay[dateKey].calls++;
    }
  });

  const recentTx = await Transaction.find({ createdAt: { $gte: sevenDaysAgo }, status: 'succeeded' });
  recentTx.forEach((tx) => {
    const dateKey = new Date(tx.createdAt).toISOString().split('T')[0];
    if (callsByDay[dateKey]) {
      callsByDay[dateKey].revenue += tx.platformFee || tx.amount * 0.1;
    }
  });

  const analyticsTrends = Object.values(callsByDay).sort((a, b) => a.date.localeCompare(b.date));

  res.status(200).json({
    success: true,
    data: {
      metrics: {
        totalUsers,
        totalProviders,
        totalConsumers,
        totalApis,
        pendingApis,
        approvedApis,
        rejectedApis,
        totalSubscriptions,
        totalTransactions: transactions.length,
        totalPlatformVolume: Math.round(totalPlatformVolume * 100) / 100,
        totalPlatformRevenue: Math.round(totalPlatformRevenue * 100) / 100,
        totalCalls,
        pendingReports: totalReports,
      },
      analyticsTrends,
      recentUsers,
      recentTransactions,
    },
  });
});

// @route   GET /api/admin/users
// @access  Private (Admin)
exports.getUsers = asyncHandler(async (req, res) => {
  const { role, status, search, page = 1, limit = 10 } = req.query;
  const query = {};

  if (typeof role === 'string' && role !== 'all' && ALLOWED_ROLES.has(role)) query.role = role;
  if (typeof status === 'string' && status !== 'all' && ALLOWED_STATUSES.has(status)) query.status = status;
  if (typeof search === 'string' && search.trim()) {
    const escaped = escapeRegex(search.trim().slice(0, 100));
    query.$or = [
      { name: { $regex: escaped, $options: 'i' } },
      { email: { $regex: escaped, $options: 'i' } },
      { company: { $regex: escaped, $options: 'i' } },
    ];
  }

  const parsedPage = parseInt(page, 10);
  const parsedLimit = parseInt(limit, 10);
  const pageNum = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const limitNum = Number.isFinite(parsedLimit) && parsedLimit > 0 ? Math.min(parsedLimit, MAX_ADMIN_LIMIT) : 10;
  const skip = (pageNum - 1) * limitNum;

  const total = await User.countDocuments(query);
  const users = await User.find(query)
    .select('-password')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limitNum);

  res.status(200).json({
    success: true,
    total,
    totalPages: Math.ceil(total / limitNum),
    currentPage: pageNum,
    data: users,
  });
});

// @route   POST /api/admin/users
// @access  Private (Admin)
exports.createUser = asyncHandler(async (req, res) => {
  const { name, email, password, role, company } = req.body;

  if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' || !email.trim() || typeof password !== 'string') {
    return res.status(400).json({ success: false, message: 'Valid name, email, and password are required' });
  }

  if (password.length < 6) {
    return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
  }

  const targetRole = role || 'consumer';
  if (!ALLOWED_ROLES.has(targetRole)) {
    return res.status(400).json({ success: false, message: 'Invalid role specified' });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) {
    return res.status(400).json({ success: false, message: 'Email is already registered' });
  }

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password,
    role: targetRole,
    company: typeof company === 'string' ? company.trim() : '',
  });

  res.status(201).json({
    success: true,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      createdAt: user.createdAt,
    },
  });
});

// @route   PUT /api/admin/users/:id
// @access  Private (Admin)
exports.updateUser = asyncHandler(async (req, res) => {
  const { name, email, role, company, status } = req.body;
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  if (typeof name === 'string' && name.trim()) user.name = name.trim();
  if (typeof email === 'string' && email.trim()) user.email = email.trim().toLowerCase();
  if (role !== undefined) {
    if (!ALLOWED_ROLES.has(role)) {
      return res.status(400).json({ success: false, message: 'Invalid role specified' });
    }
    user.role = role;
  }
  if (typeof company === 'string') user.company = company.trim();
  if (status !== undefined) {
    if (!ALLOWED_STATUSES.has(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status specified' });
    }
    user.status = status;
  }

  await user.save();

  res.status(200).json({
    success: true,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
    },
  });
});

// @route   PUT /api/admin/users/:id/toggle-status
// @access  Private (Admin)
exports.toggleUserStatus = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  user.status = user.status === 'active' ? 'suspended' : 'active';
  await user.save();

  // Create notification
  await Notification.create({
    recipient: user._id,
    type: 'account_status',
    title: user.status === 'active' ? 'Account Re-activated' : 'Account Suspended',
    message: `Your account status has been changed to ${user.status} by an administrator.`,
  });

  res.status(200).json({
    success: true,
    message: `User status changed to ${user.status}`,
    data: user,
  });
});

// @route   DELETE /api/admin/users/:id
// @access  Private (Admin)
exports.deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  if (user._id.toString() === req.user._id.toString()) {
    return res.status(400).json({ success: false, message: 'Admin cannot delete their own account' });
  }

  await user.deleteOne();
  res.status(200).json({ success: true, message: 'User deleted successfully' });
});

// @route   GET /api/admin/apis
// @access  Private (Admin)
exports.getApis = asyncHandler(async (req, res) => {
  const { status, category, search, page = 1, limit = 10 } = req.query;
  const query = {};

  if (status && status !== 'all') query.status = status;
  if (category && category !== 'all') query.category = category;
  if (search && search.trim()) {
    query.name = { $regex: search.trim(), $options: 'i' };
  }

  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 10;
  const skip = (pageNum - 1) * limitNum;

  const total = await API.countDocuments(query);
  const apis = await API.find(query)
    .populate('category', 'name slug icon')
    .populate('provider', 'name email company')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limitNum);

  res.status(200).json({
    success: true,
    total,
    totalPages: Math.ceil(total / limitNum),
    currentPage: pageNum,
    data: apis,
  });
});

// @route   PUT /api/admin/apis/:id/approve
// @access  Private (Admin)
exports.approveApi = asyncHandler(async (req, res) => {
  const api = await API.findById(req.params.id);
  if (!api) {
    return res.status(404).json({ success: false, message: 'API not found' });
  }

  api.status = 'approved';
  api.rejectionReason = '';
  await api.save();

  // Send notification to provider
  await Notification.create({
    recipient: api.provider,
    type: 'api_approved',
    title: 'API Approved!',
    message: `Congratulations! Your API "${api.name}" has been approved and is now live on the marketplace.`,
    link: `/api/${api.slug}`,
  });

  res.status(200).json({
    success: true,
    message: `API "${api.name}" has been approved successfully!`,
    data: api,
  });
});

// @route   PUT /api/admin/apis/:id/reject
// @access  Private (Admin)
exports.rejectApi = asyncHandler(async (req, res) => {
  const { reason } = req.body;

  if (!reason || !reason.trim()) {
    return res.status(400).json({ success: false, message: 'Rejection reason is required' });
  }

  const api = await API.findById(req.params.id);
  if (!api) {
    return res.status(404).json({ success: false, message: 'API not found' });
  }

  api.status = 'rejected';
  api.rejectionReason = reason.trim();
  await api.save();

  // Send notification to provider
  await Notification.create({
    recipient: api.provider,
    type: 'api_rejected',
    title: 'API Rejected',
    message: `Your API "${api.name}" was not approved. Reason: "${reason.trim()}". You can update and resubmit.`,
    link: '/provider/apis',
  });

  res.status(200).json({
    success: true,
    message: `API "${api.name}" has been rejected.`,
    data: api,
  });
});

// @route   PUT /api/admin/apis/:id/toggle-suspend
// @access  Private (Admin)
exports.toggleSuspendApi = asyncHandler(async (req, res) => {
  const api = await API.findById(req.params.id);
  if (!api) {
    return res.status(404).json({ success: false, message: 'API not found' });
  }

  api.status = api.status === 'suspended' ? 'approved' : 'suspended';
  await api.save();

  res.status(200).json({
    success: true,
    message: `API status set to ${api.status}`,
    data: api,
  });
});

// @route   GET /api/admin/subscriptions
// @access  Private (Admin)
exports.getSubscriptions = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 10 } = req.query;
  const query = {};
  if (status && status !== 'all') query.status = status;

  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 10;
  const skip = (pageNum - 1) * limitNum;

  const total = await Subscription.countDocuments(query);
  const subscriptions = await Subscription.find(query)
    .populate('user', 'name email')
    .populate('api', 'name slug provider')
    .populate('plan', 'name price')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limitNum);

  res.status(200).json({
    success: true,
    total,
    totalPages: Math.ceil(total / limitNum),
    currentPage: pageNum,
    data: subscriptions,
  });
});

// @route   GET /api/admin/transactions
// @access  Private (Admin)
exports.getTransactions = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 10;
  const skip = (pageNum - 1) * limitNum;

  const total = await Transaction.countDocuments();
  const transactions = await Transaction.find()
    .populate('user', 'name email')
    .populate('provider', 'name email company')
    .populate('api', 'name slug')
    .populate('plan', 'name price')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limitNum);

  res.status(200).json({
    success: true,
    total,
    totalPages: Math.ceil(total / limitNum),
    currentPage: pageNum,
    data: transactions,
  });
});

// @route   GET /api/admin/reports
// @access  Private (Admin)
exports.getReports = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 10 } = req.query;
  const query = {};
  if (status && status !== 'all') query.status = status;

  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 10;
  const skip = (pageNum - 1) * limitNum;

  const total = await Report.countDocuments(query);
  const reports = await Report.find(query)
    .populate('user', 'name email')
    .populate('api', 'name slug provider status')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limitNum);

  res.status(200).json({
    success: true,
    total,
    totalPages: Math.ceil(total / limitNum),
    currentPage: pageNum,
    data: reports,
  });
});

// @route   PUT /api/admin/reports/:id/resolve
// @access  Private (Admin)
exports.resolveReport = asyncHandler(async (req, res) => {
  const { action, resolutionNotes, suspendApi } = req.body; // action: 'resolved' or 'dismissed'

  const report = await Report.findById(req.params.id);
  if (!report) {
    return res.status(404).json({ success: false, message: 'Report not found' });
  }

  report.status = action === 'dismissed' ? 'dismissed' : 'resolved';
  report.resolutionNotes = resolutionNotes || '';
  report.resolvedBy = req.user._id;
  await report.save();

  if (suspendApi) {
    await API.findByIdAndUpdate(report.api, { status: 'suspended' });
  }

  res.status(200).json({
    success: true,
    message: `Report marked as ${report.status}`,
    data: report,
  });
});

// @route   GET /api/admin/reviews
// @access  Private (Admin)
exports.getReviews = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 10;
  const skip = (pageNum - 1) * limitNum;

  const total = await Review.countDocuments();
  const reviews = await Review.find()
    .populate('user', 'name email')
    .populate('api', 'name slug')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limitNum);

  res.status(200).json({
    success: true,
    total,
    totalPages: Math.ceil(total / limitNum),
    currentPage: pageNum,
    data: reviews,
  });
});

// @route   DELETE /api/admin/reviews/:id
// @access  Private (Admin)
exports.deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) {
    return res.status(404).json({ success: false, message: 'Review not found' });
  }

  const apiId = review.api;
  await review.deleteOne();

  // Recalculate average rating
  const remaining = await Review.find({ api: apiId, status: 'approved' });
  const avg = remaining.length > 0 ? remaining.reduce((acc, r) => acc + r.rating, 0) / remaining.length : 0;

  await API.findByIdAndUpdate(apiId, {
    averageRating: Math.round(avg * 10) / 10,
    reviewCount: remaining.length,
  });

  res.status(200).json({ success: true, message: 'Review removed successfully' });
});

// @route   GET /api/admin/settings
// @access  Private (Admin)
exports.getPlatformSettings = asyncHandler(async (req, res) => {
  let settings = await PlatformSetting.findOne();
  if (!settings) {
    settings = await PlatformSetting.create({});
  }
  res.status(200).json({ success: true, data: settings });
});

// @route   PUT /api/admin/settings
// @access  Private (Admin)
exports.updatePlatformSettings = asyncHandler(async (req, res) => {
  let settings = await PlatformSetting.findOne();
  if (!settings) {
    settings = await PlatformSetting.create(req.body);
  } else {
    Object.assign(settings, req.body);
    await settings.save();
  }
  res.status(200).json({ success: true, data: settings, message: 'Settings updated successfully' });
});
