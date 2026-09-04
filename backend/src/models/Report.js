const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    api: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'API',
      required: true,
      index: true,
    },
    reason: {
      type: String,
      enum: ['broken', 'incorrect_docs', 'abuse', 'spam', 'security', 'other'],
      required: true,
    },
    details: {
      type: String,
      required: [true, 'Please provide report details'],
      maxlength: 1000,
    },
    status: {
      type: String,
      enum: ['pending', 'investigating', 'resolved', 'dismissed'],
      default: 'pending',
    },
    resolutionNotes: {
      type: String,
      default: '',
    },
    resolvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Report', reportSchema);
