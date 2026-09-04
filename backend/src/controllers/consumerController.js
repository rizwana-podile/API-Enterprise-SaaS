const Subscription = require('../models/Subscription');
const APIKey = require('../models/APIKey');
const UsageLog = require('../models/UsageLog');
const Favorite = require('../models/Favorite');
const Transaction = require('../models/Transaction');
const asyncHandler = require('../utils/asyncHandler');

// @route   GET /api/consumer/overview
// @access  Private (Consumer)
exports.getConsumerOverview = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const activeSubscriptions = await Subscription.find({ user: userId, status: 'active' })
    .populate('api', 'name slug logo category averageRating healthStatus')
    .populate('plan', 'name price requestLimit');

  const totalSubscriptions = activeSubscriptions.length;
  const activeKeys = await APIKey.countDocuments({ user: userId, status: 'active' });

  // Total calls
  const totalCalls = await UsageLog.countDocuments({ user: userId });

  // Monthly spending
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const transactions = await Transaction.find({
    user: userId,
    status: 'succeeded',
    createdAt: { $gte: startOfMonth },
  });
  const monthlySpending = transactions.reduce((acc, t) => acc + t.amount, 0);

  // Favorites count
  const favoritesCount = await Favorite.countDocuments({ user: userId });

  // Recent 5 API calls
  const recentCalls = await UsageLog.find({ user: userId })
    .populate('api', 'name slug')
    .sort({ timestamp: -1 })
    .limit(5);

  // 7-day usage trend
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const usageLogs = await UsageLog.find({ user: userId, timestamp: { $gte: sevenDaysAgo } });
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

  const usageTrends = Object.values(callsByDay).sort((a, b) => a.date.localeCompare(b.date));

  res.status(200).json({
    success: true,
    data: {
      stats: {
        totalSubscriptions,
        activeKeys,
        totalCalls,
        monthlySpending: Math.round(monthlySpending * 100) / 100,
        favoritesCount,
      },
      activeSubscriptions,
      usageTrends,
      recentCalls,
    },
  });
});
