const Favorite = require('../models/Favorite');
const asyncHandler = require('../utils/asyncHandler');

// @route   GET /api/favorites
// @access  Private (Consumer)
exports.getMyFavorites = asyncHandler(async (req, res) => {
  const favorites = await Favorite.find({ user: req.user._id })
    .populate({
      path: 'api',
      populate: [
        { path: 'category', select: 'name slug icon' },
        { path: 'provider', select: 'name company' },
      ],
    })
    .sort({ createdAt: -1 });

  // Filter out any where API was deleted
  const valid = favorites.filter((f) => f.api != null);

  res.status(200).json({
    success: true,
    count: valid.length,
    data: valid.map((f) => f.api),
  });
});

// @route   POST /api/favorites/toggle/:apiId
// @access  Private (Consumer)
exports.toggleFavorite = asyncHandler(async (req, res) => {
  const { apiId } = req.params;

  const existing = await Favorite.findOne({ user: req.user._id, api: apiId });
  if (existing) {
    await existing.deleteOne();
    return res.status(200).json({
      success: true,
      isFavorited: false,
      message: 'Removed from favorites',
    });
  }

  await Favorite.create({ user: req.user._id, api: apiId });
  res.status(200).json({
    success: true,
    isFavorited: true,
    message: 'Added to favorites',
  });
});

// @route   GET /api/favorites/check/:apiId
// @access  Private (Consumer)
exports.checkFavorite = asyncHandler(async (req, res) => {
  const existing = await Favorite.findOne({ user: req.user._id, api: req.params.apiId });
  res.status(200).json({
    success: true,
    isFavorited: !!existing,
  });
});
