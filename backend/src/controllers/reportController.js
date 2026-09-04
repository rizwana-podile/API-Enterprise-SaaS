const Report = require('../models/Report');
const asyncHandler = require('../utils/asyncHandler');

// @route   POST /api/reports
// @access  Private (Consumer, Provider)
exports.submitReport = asyncHandler(async (req, res) => {
  const { apiId, reason, details } = req.body;

  if (!apiId || !reason || !details) {
    return res.status(400).json({
      success: false,
      message: 'Please provide API, report reason, and detailed explanation',
    });
  }

  const report = await Report.create({
    user: req.user._id,
    api: apiId,
    reason,
    details,
    status: 'pending',
  });

  res.status(201).json({
    success: true,
    message: 'Report submitted successfully. Our team will investigate.',
    data: report,
  });
});
