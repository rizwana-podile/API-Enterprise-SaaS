const Report = require('../models/Report');
const API = require('../models/API');
const mongoose = require('mongoose');
const asyncHandler = require('../utils/asyncHandler');

// @route   POST /api/reports
// @access  Private (Consumer, Provider)
exports.submitReport = asyncHandler(async (req, res) => {
  const { apiId, reason, details } = req.body;

  if (!apiId || typeof apiId !== 'string' || !mongoose.Types.ObjectId.isValid(apiId)) {
    return res.status(400).json({
      success: false,
      message: 'Valid API ID is required',
    });
  }

  if (typeof reason !== 'string' || !reason.trim() || reason.trim().length > 120) {
    return res.status(400).json({
      success: false,
      message: 'Report reason must be 1 to 120 characters',
    });
  }

  if (typeof details !== 'string' || details.trim().length < 10 || details.trim().length > 2000) {
    return res.status(400).json({
      success: false,
      message: 'Report details must be between 10 and 2000 characters',
    });
  }

  const api = await API.findById(apiId);
  if (!api) {
    return res.status(404).json({
      success: false,
      message: 'API not found',
    });
  }

  const report = await Report.create({
    user: req.user._id,
    api: apiId,
    reason: reason.trim(),
    details: details.trim(),
    status: 'pending',
  });

  res.status(201).json({
    success: true,
    message: 'Report submitted successfully. Our team will investigate.',
    data: report,
  });
});
