const mongoose = require('mongoose');

const usageLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    api: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'API',
      required: true,
      index: true,
    },
    endpoint: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'APIEndpoint',
      default: null,
    },
    endpointPath: {
      type: String,
      required: true,
    },
    method: {
      type: String,
      default: 'GET',
    },
    statusCode: {
      type: Number,
      default: 200,
    },
    responseTimeMs: {
      type: Number,
      default: 120,
    },
    ipAddress: {
      type: String,
      default: '127.0.0.1',
    },
    userAgent: {
      type: String,
      default: '',
    },
    errorMessage: {
      type: String,
      default: '',
    },
    timestamp: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

usageLogSchema.index({ api: 1, timestamp: -1 });
usageLogSchema.index({ user: 1, timestamp: -1 });

module.exports = mongoose.model('UsageLog', usageLogSchema);
