const mongoose = require('mongoose');
const UsageLog = require('../models/UsageLog');
const asyncHandler = require('../utils/asyncHandler');

function parsePagination(page, limit) {
  const rawPage = Number.parseInt(page, 10);
  const rawLimit = Number.parseInt(limit, 10);
  const pageNum = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;
  const limitNum = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, 100) : 15;
  return { pageNum, limitNum, skip: (pageNum - 1) * limitNum };
}

// @route   GET /api/usage/logs
// @access  Private (Consumer)
exports.getMyUsageLogs = asyncHandler(async (req, res) => {
  const { apiId, page = 1, limit = 15 } = req.query;
  const query = { user: req.user._id };

  if (apiId) {
    if (!mongoose.Types.ObjectId.isValid(apiId)) {
      return res.status(400).json({ success: false, message: 'Invalid apiId format' });
    }
    query.api = apiId;
  }

  const { pageNum, limitNum, skip } = parsePagination(page, limit);

  const total = await UsageLog.countDocuments(query);
  const logs = await UsageLog.find(query)
    .populate('api', 'name slug')
    .sort({ timestamp: -1 })
    .skip(skip)
    .limit(limitNum);

  res.status(200).json({
    success: true,
    total,
    totalPages: Math.ceil(total / limitNum) || 0,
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

  const [totalRequests, requestsToday, requestsWeek, requestsMonth, successfulRequests, latencyAgg, apiBreakdown] = await Promise.all([
    UsageLog.countDocuments({ user: userId }),
    UsageLog.countDocuments({ user: userId, timestamp: { $gte: startOfToday } }),
    UsageLog.countDocuments({ user: userId, timestamp: { $gte: startOfWeek } }),
    UsageLog.countDocuments({ user: userId, timestamp: { $gte: startOfMonth } }),
    UsageLog.countDocuments({ user: userId, statusCode: { $gte: 200, $lt: 400 } }),
    UsageLog.aggregate([
      { $match: { user: userId } },
      { $group: { _id: null, avgMs: { $avg: '$responseTimeMs' } } }
    ]),
    UsageLog.aggregate([
      { $match: { user: userId } },
      { $group: { _id: '$api', count: { $sum: 1 } } },
      { $lookup: { from: 'apis', localField: '_id', foreignField: '_id', as: 'apiDetails' } },
      { $unwind: '$apiDetails' },
      { $project: { apiName: '$apiDetails.name', slug: '$apiDetails.slug', count: 1 } },
      { $sort: { count: -1 } },
    ])
  ]);

  const failedRequests = Math.max(0, totalRequests - successfulRequests);
  const avgResponseTime = latencyAgg && latencyAgg[0] && Number.isFinite(latencyAgg[0].avgMs)
    ? Math.round(latencyAgg[0].avgMs)
    : 0;

  res.status(200).json({
    success: true,
    data: {
      totalRequests,
      requestsToday,
      requestsWeek,
      requestsMonth,
      successfulRequests,
      failedRequests,
      successRate: totalRequests > 0 ? Math.round((successfulRequests / totalRequests) * 100) : 0,
      avgResponseTime,
      apiBreakdown,
    },
  });
});

exports._helpers = { parsePagination };
