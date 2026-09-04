const mongoose = require('mongoose');

const apiSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide an API name'],
      trim: true,
      maxlength: [100, 'API name cannot exceed 100 characters'],
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a short description'],
      maxlength: [300, 'Description cannot exceed 300 characters'],
    },
    longDescription: {
      type: String,
      default: '',
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required'],
    },
    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Provider is required'],
    },
    logo: {
      type: String,
      default: '',
    },
    version: {
      type: String,
      default: '1.0.0',
    },
    baseUrl: {
      type: String,
      default: 'https://api.example.com/v1',
    },
    authenticationType: {
      type: String,
      enum: ['apiKey', 'bearer', 'basic', 'none'],
      default: 'apiKey',
    },
    pricingType: {
      type: String,
      enum: ['free', 'freemium', 'paid'],
      default: 'freemium',
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'suspended'],
      default: 'pending',
    },
    rejectionReason: {
      type: String,
      default: '',
    },
    visibility: {
      type: String,
      enum: ['public', 'private'],
      default: 'public',
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    totalCalls: {
      type: Number,
      default: 0,
    },
    successCalls: {
      type: Number,
      default: 0,
    },
    errorCalls: {
      type: Number,
      default: 0,
    },
    averageRating: {
      type: Number,
      default: 0,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    subscribersCount: {
      type: Number,
      default: 0,
    },
    healthStatus: {
      type: String,
      enum: ['online', 'degraded', 'offline'],
      default: 'online',
    },
    lastHealthCheck: {
      type: Date,
      default: Date.now,
    },
    rateLimitPerMinute: {
      type: Number,
      default: 60,
    },
  },
  {
    timestamps: true,
  }
);

apiSchema.index({ name: 'text', description: 'text', tags: 'text' });
apiSchema.index({ category: 1, status: 1 });
apiSchema.index({ provider: 1 });

module.exports = mongoose.model('API', apiSchema);
