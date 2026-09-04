const UsageLog = require('../models/UsageLog');
const asyncHandler = require('../utils/asyncHandler');

// @route   GET /api/usage/logs
// @access  Private (Consumer)
exports.getMyUsageLogs = asyncHandler(async (req, res) => {
  const { apiId, page = 1, limit = 15 } = req.query;
  const query = { user: req.user._id };

  if (apiId) query.api = apiId;

  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 15;
  const skip = (pageNum - 1) * limitNum;

  const total = await UsageLog.countDocuments(query);
  const logs = await UsageLog.find(query)
    .populate('api', 'name slug')
    .sort({ timestamp: -1 })
    .skip(skip)
    .limit(limitNum);

  res.status(200).json({
    success: true,
    total,
    totalPages: Math.ceil(total / limitNum),
    currentPage: pageNum,
    data: logs,
  });
});

// @route   GET /api/usage/stats
// @access  Private (Consumer)
exports.getMyUsageStats = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - 7);
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const totalRequests = await UsageLog.countDocuments({ user: userId });
  const requestsToday = await UsageLog.countDocuments({ user: userId, timestamp: { $gte: startOfToday } });
  const requestsWeek = await UsageLog.countDocuments({ user: userId, timestamp: { $gte: startOfWeek } });
  const requestsMonth = await UsageLog.countDocuments({ user: userId, timestamp: { $gte: startOfMonth } });

  const successfulRequests = await UsageLog.countDocuments({
    user: userId,
    statusCode: { $gte: 200, $lt: 400 },
  });
  const failedRequests = totalRequests - successfulRequests;

  // Average response time
  const allLogs = await UsageLog.find({ user: userId }).select('responseTimeMs');
  const avgResponseTime = allLogs.length > 0
    ? Math.round(allLogs.reduce((acc, l) => acc + (l.responseTimeMs || 0), 0) / allLogs.length)
    : 0;

  // Requests by API
  const apiBreakdown = await UsageLog.aggregate([
    { $match: { user: userId } },
    { $group: { _id: '$api', count: { $sum: 1 } } },
    { $lookup: { from: 'apis', localField: '_id', foreignField: '_id', as: 'apiDetails' } },
    { $unwind: '$apiDetails' },
    { $project: { apiName: '$apiDetails.name', slug: '$apiDetails.slug', count: 1 } },
    { $sort: { count: -1 } },
  ]);

  res.status(200).json({
    success: true,
    data: {
      totalRequests,
      requestsToday,
      requestsWeek,
      requestsMonth,
      successfulRequests,
      failedRequests,
      successRate: totalRequests > 0 ? Math.round((successfulRequests / totalRequests) * 100) : 100,
      avgResponseTime,
      apiBreakdown,
    },
  });
});
