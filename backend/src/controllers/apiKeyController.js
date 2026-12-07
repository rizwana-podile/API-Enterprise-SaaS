const APIKey = require('../models/APIKey');
const crypto = require('crypto');
const mongoose = require('mongoose');
const asyncHandler = require('../utils/asyncHandler');

const MAX_USAGE_LIMIT = 10_000_000;

// Hash helper
const hashKey = (key) => crypto.createHash('sha256').update(key).digest('hex');

const createKeyMaterial = () => {
  const randomBytes = crypto.randomBytes(18).toString('hex');
  const rawKey = `ak_live_${randomBytes}`;
  return {
    rawKey,
    keyHash: hashKey(rawKey),
    maskedKey: `ak_live_${rawKey.slice(8, 12)}...${rawKey.slice(-4)}`,
  };
};

// @route   GET /api/api-keys
// @access  Private (Consumer)
exports.getMyKeys = asyncHandler(async (req, res) => {
  const keys = await APIKey.find({ user: req.user._id })
    .populate('api', 'name slug')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: keys.length,
    data: keys,
  });
});

// @route   POST /api/api-keys
// @access  Private (Consumer)
exports.generateKey = asyncHandler(async (req, res) => {
  const { name, apiId, usageLimit = 10000 } = req.body;

  if (name !== undefined && name !== null && (typeof name !== 'string' || !name.trim() || name.trim().length > 80)) {
    return res.status(400).json({ success: false, message: 'Key name must be a non-empty string up to 80 characters' });
  }

  const parsedLimit = Number(usageLimit);
  if (!Number.isInteger(parsedLimit) || parsedLimit < 1 || parsedLimit > MAX_USAGE_LIMIT) {
    return res.status(400).json({ success: false, message: `Usage limit must be an integer between 1 and ${MAX_USAGE_LIMIT}` });
  }

  if (apiId && (typeof apiId !== 'string' || !mongoose.Types.ObjectId.isValid(apiId))) {
    return res.status(400).json({ success: false, message: 'Invalid API ID format' });
  }

  const { rawKey, keyHash, maskedKey } = createKeyMaterial();

  const apiKey = await APIKey.create({
    user: req.user._id,
    api: apiId || null,
    name: typeof name === 'string' && name.trim() ? name.trim() : 'Default Production Key',
    keyHash,
    maskedKey,
    usageLimit: parsedLimit,
  });

  res.status(201).json({
    success: true,
    message: 'API Key generated successfully! Please copy it now as you will not be able to see it again.',
    apiKey: {
      _id: apiKey._id,
      name: apiKey.name,
      maskedKey: apiKey.maskedKey,
      status: apiKey.status,
      usageLimit: apiKey.usageLimit,
      usageCount: apiKey.usageCount,
      createdAt: apiKey.createdAt,
      rawKey, // returned only on generation
    },
  });
});

// @route   PUT /api/api-keys/:id/revoke
// @access  Private (Consumer)
exports.revokeKey = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ success: false, message: 'Invalid API Key ID format' });
  }

  const apiKey = await APIKey.findById(req.params.id);

  if (!apiKey) {
    return res.status(404).json({ success: false, message: 'API Key not found' });
  }

  if (apiKey.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'Not authorized' });
  }

  if (apiKey.status === 'revoked') {
    return res.status(400).json({ success: false, message: 'API Key is already revoked' });
  }

  apiKey.status = 'revoked';
  await apiKey.save();

  res.status(200).json({
    success: true,
    message: 'API Key revoked successfully',
    data: apiKey,
  });
});

// @route   POST /api/api-keys/:id/regenerate
// @access  Private (Consumer)
exports.regenerateKey = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ success: false, message: 'Invalid API Key ID format' });
  }

  const oldKey = await APIKey.findById(req.params.id);

  if (!oldKey) {
    return res.status(404).json({ success: false, message: 'API Key not found' });
  }

  if (oldKey.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'Not authorized' });
  }

  if (oldKey.status === 'revoked') {
    return res.status(400).json({ success: false, message: 'Cannot regenerate a revoked API Key' });
  }

  // Revoke old key
  oldKey.status = 'revoked';
  await oldKey.save();

  const { rawKey, keyHash, maskedKey } = createKeyMaterial();

  const newKey = await APIKey.create({
    user: req.user._id,
    api: oldKey.api,
    name: `${oldKey.name} (Regenerated)`,
    keyHash,
    maskedKey,
    usageLimit: oldKey.usageLimit,
  });

  res.status(201).json({
    success: true,
    message: 'API Key regenerated successfully! Old key has been revoked.',
    apiKey: {
      _id: newKey._id,
      name: newKey.name,
      maskedKey: newKey.maskedKey,
      status: newKey.status,
      usageLimit: newKey.usageLimit,
      usageCount: newKey.usageCount,
      createdAt: newKey.createdAt,
      rawKey,
    },
  });
});
