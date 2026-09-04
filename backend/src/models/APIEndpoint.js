const mongoose = require('mongoose');

const parameterSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    in: { type: String, enum: ['query', 'path', 'header'], default: 'query' },
    type: { type: String, default: 'string' },
    required: { type: Boolean, default: false },
    defaultValue: { type: String, default: '' },
    description: { type: String, default: '' },
  },
  { _id: false }
);

const headerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: { type: String, default: 'string' },
    required: { type: Boolean, default: false },
    defaultValue: { type: String, default: '' },
    description: { type: String, default: '' },
  },
  { _id: false }
);

const responseSchema = new mongoose.Schema(
  {
    statusCode: { type: Number, default: 200 },
    description: { type: String, default: 'Successful response' },
    exampleBody: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { _id: false }
);

const apiEndpointSchema = new mongoose.Schema(
  {
    api: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'API',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Please provide an endpoint name'],
      trim: true,
    },
    method: {
      type: String,
      enum: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
      default: 'GET',
    },
    path: {
      type: String,
      required: [true, 'Please provide endpoint path'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    headers: [headerSchema],
    parameters: [parameterSchema],
    requestBody: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    responses: [responseSchema],
    mockResponse: {
      type: mongoose.Schema.Types.Mixed,
      default: { success: true, message: 'Sample response' },
    },
    isLive: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('APIEndpoint', apiEndpointSchema);
