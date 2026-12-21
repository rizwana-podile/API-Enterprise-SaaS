const mongoose = require('mongoose');
const Favorite = require('../models/Favorite');
const API = require('../models/API');
const asyncHandler = require('../utils/asyncHandler');

exports.getMyFavorites = asyncHandler(async (req, res) => {
  const favorites = await Favorite.find({ user: req.user._id })
    .populate({ path: 'api', populate: [{ path: 'category', select: 'name slug icon' }, { path: 'provider', select: 'name company' }] })
    .sort({ createdAt: -1 });
  const valid = favorites.filter((f) => f && f.api != null);
  res.status(200).json({ success: true, count: valid.length, data: valid.map((f) => f.api) });
});

exports.toggleFavorite = asyncHandler(async (req, res) => {
  const { apiId } = req.params;
  if (!mongoose.Types.ObjectId.isValid(apiId)) {
    return res.status(400).json({ success: false, message: 'Invalid API ID' });
  }
  const existing = await Favorite.findOne({ user: req.user._id, api: apiId });
  if (existing) {
    await existing.deleteOne();
    return res.status(200).json({ success: true, isFavorited: false, message: 'Removed from favorites' });
  }
  const api = await API.findById(apiId);
  if (!api) {
    return res.status(404).json({ success: false, message: 'API not found' });
  }
  await Favorite.create({ user: req.user._id, api: apiId });
  res.status(200).json({ success: true, isFavorited: true, message: 'Added to favorites' });
});

exports.checkFavorite = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.apiId)) {
    return res.status(400).json({ success: false, message: 'Invalid API ID' });
  }
  const existing = await Favorite.findOne({ user: req.user._id, api: req.params.apiId });
  res.status(200).json({ success: true, isFavorited: !!existing });
});
