const mongoose = require('mongoose');

const planSchema = new mongoose.Schema(
  {
    api: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'API',
      required: true,
      index: true,
    },
    name: {
      type: String,
      enum: ['Free', 'Basic', 'Pro', 'Enterprise'],
      required: true,
    },
    price: {
      type: Number,
      default: 0,
      min: 0,
    },
    billingInterval: {
      type: String,
      enum: ['monthly', 'yearly'],
      default: 'monthly',
    },
    requestLimit: {
      type: Number,
      default: 100,
    },
    rateLimitPerMinute: {
      type: Number,
      default: 10,
    },
    features: [
      {
        type: String,
      },
    ],
    isPopular: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Plan', planSchema);
