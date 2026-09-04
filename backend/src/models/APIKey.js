const mongoose = require('mongoose');

const apiKeySchema = new mongoose.Schema(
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
      default: null,
    },
    name: {
      type: String,
      required: [true, 'Please provide a key name'],
      trim: true,
      default: 'Default API Key',
    },
    keyHash: {
      type: String,
      required: true,
      select: false,
    },
    maskedKey: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['active', 'revoked'],
      default: 'active',
    },
    usageLimit: {
      type: Number,
      default: 10000,
    },
    usageCount: {
      type: Number,
      default: 0,
    },
    lastUsedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('APIKey', apiKeySchema);
