const Subscription = require('../models/Subscription');
const APIKey = require('../models/APIKey');
const UsageLog = require('../models/UsageLog');
const Favorite = require('../models/Favorite');
const Transaction = require('../models/Transaction');
const asyncHandler = require('../utils/asyncHandler');

exports.getConsumerOverview = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const activeSubscriptions = await Subscription.find({ user: userId, status: 'active' })
    .populate('api', 'name slug logo category averageRating healthStatus')
    .populate('plan', 'name price requestLimit');

  const totalSubscriptions = activeSubscriptions.length;
  const activeKeys = await APIKey.countDocuments({ user: userId, status: 'active' });
  const totalCalls = await UsageLog.countDocuments({ user: userId });

  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const transactions = await Transaction.find({ user: userId, status: 'succeeded', createdAt: { $gte: startOfMonth } });
  const monthlySpending = transactions.reduce((acc, t) => acc + (Number.isFinite(Number(t?.amount)) ? Number(t.amount) : 0), 0);
  const favoritesCount = await Favorite.countDocuments({ user: userId });

  const recentCalls = await UsageLog.find({ user: userId })
    .populate('api', 'name slug')
    .sort({ timestamp: -1 })
    .limit(5);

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
    const parsed = log?.timestamp ? new Date(log.timestamp) : null;
    if (!parsed || Number.isNaN(parsed.getTime())) return;
    const logDate = parsed.toISOString().split('T')[0];
    if (callsByDay[logDate]) {
      callsByDay[logDate].calls++;
      if (log.statusCode >= 200 && log.statusCode < 400) callsByDay[logDate].successful++;
      else callsByDay[logDate].errors++;
    }
  });

  const usageTrends = Object.values(callsByDay).sort((a, b) => a.date.localeCompare(b.date));
  res.status(200).json({
    success: true,
    data: {
      stats: { totalSubscriptions, activeKeys, totalCalls, monthlySpending: Math.round(monthlySpending * 100) / 100, favoritesCount },
      activeSubscriptions,
      usageTrends,
      recentCalls,
    },
  });
});
