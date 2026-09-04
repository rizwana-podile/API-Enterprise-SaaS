const APIKey = require('../models/APIKey');
const crypto = require('crypto');
const asyncHandler = require('../utils/asyncHandler');

// Hash helper
const hashKey = (key) => crypto.createHash('sha256').update(key).digest('hex');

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

  // Generate random secure key
  const randomBytes = crypto.randomBytes(18).toString('hex');
  const rawKey = `ak_live_${randomBytes}`;
  const keyHash = hashKey(rawKey);
  const maskedKey = `ak_live_${rawKey.slice(8, 12)}...${rawKey.slice(-4)}`;

  const apiKey = await APIKey.create({
    user: req.user._id,
    api: apiId || null,
    name: name || 'Default Production Key',
    keyHash,
    maskedKey,
    usageLimit,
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
  const apiKey = await APIKey.findById(req.params.id);

  if (!apiKey) {
    return res.status(404).json({ success: false, message: 'API Key not found' });
  }

  if (apiKey.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'Not authorized' });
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
  const oldKey = await APIKey.findById(req.params.id);

  if (!oldKey) {
    return res.status(404).json({ success: false, message: 'API Key not found' });
  }

  if (oldKey.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'Not authorized' });
  }

  // Revoke old key
  oldKey.status = 'revoked';
  await oldKey.save();

  // Generate new key
  const randomBytes = crypto.randomBytes(18).toString('hex');
  const rawKey = `ak_live_${randomBytes}`;
  const keyHash = hashKey(rawKey);
  const maskedKey = `ak_live_${rawKey.slice(8, 12)}...${rawKey.slice(-4)}`;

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
