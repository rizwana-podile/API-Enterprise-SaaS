const Review = require('../models/Review');
const API = require('../models/API');
const mongoose = require('mongoose');
const asyncHandler = require('../utils/asyncHandler');

const parseValidRating = (rating) => {
  const num = Number(rating);
  if (!Number.isInteger(num) || num < 1 || num > 5) return null;
  return num;
};

// Helper to recalculate API rating
const updateApiRatingMetrics = async (apiId) => {
  const reviews = await Review.find({ api: apiId, status: 'approved' });
  const count = reviews.length;
  const avg = count > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / count : 0;

  await API.findByIdAndUpdate(apiId, {
    averageRating: Math.round(avg * 10) / 10,
    reviewCount: count,
  });
};

// @route   GET /api/reviews/api/:apiId
// @access  Public
exports.getApiReviews = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.apiId)) {
    return res.status(400).json({ success: false, message: 'Invalid API ID format' });
  }

  const reviews = await Review.find({ api: req.params.apiId, status: 'approved' })
    .populate('user', 'name avatar')
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, count: reviews.length, data: reviews });
});

// @route   POST /api/reviews
// @access  Private (Consumer)
exports.createReview = asyncHandler(async (req, res) => {
  const { apiId, rating, title, comment } = req.body;

  if (!apiId || typeof apiId !== 'string' || !mongoose.Types.ObjectId.isValid(apiId)) {
    return res.status(400).json({ success: false, message: 'Valid API ID is required' });
  }

  const validRating = parseValidRating(rating);
  if (!validRating) {
    return res.status(400).json({ success: false, message: 'Rating must be an integer between 1 and 5' });
  }

  if (typeof title !== 'string' || !title.trim() || title.trim().length > 120) {
    return res.status(400).json({ success: false, message: 'Review title must be 1 to 120 characters' });
  }

  if (typeof comment !== 'string' || !comment.trim() || comment.trim().length > 2000) {
    return res.status(400).json({ success: false, message: 'Review comment must be 1 to 2000 characters' });
  }

  const api = await API.findById(apiId);
  if (!api) {
    return res.status(404).json({ success: false, message: 'API not found' });
  }

  const existing = await Review.findOne({ user: req.user._id, api: apiId });
  if (existing) {
    return res.status(400).json({ success: false, message: 'You have already reviewed this API. You can edit your existing review.' });
  }

  const review = await Review.create({
    user: req.user._id,
    api: apiId,
    rating: validRating,
    title: title.trim(),
    comment: comment.trim(),
    status: 'approved',
  });

  await updateApiRatingMetrics(apiId);

  res.status(201).json({
    success: true,
    data: review,
    message: 'Review submitted successfully!',
  });
});

// @route   PUT /api/reviews/:id
// @access  Private (Consumer)
exports.updateReview = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ success: false, message: 'Invalid review ID format' });
  }

  const review = await Review.findById(req.params.id);
  if (!review) {
    return res.status(404).json({ success: false, message: 'Review not found' });
  }

  if (review.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'Not authorized to edit this review' });
  }

  const { rating, title, comment } = req.body;
  if (rating !== undefined) {
    const validRating = parseValidRating(rating);
    if (!validRating) {
      return res.status(400).json({ success: false, message: 'Rating must be an integer between 1 and 5' });
    }
    review.rating = validRating;
  }
  if (title !== undefined) {
    if (typeof title !== 'string' || !title.trim() || title.trim().length > 120) {
      return res.status(400).json({ success: false, message: 'Review title must be 1 to 120 characters' });
    }
    review.title = title.trim();
  }
  if (comment !== undefined) {
    if (typeof comment !== 'string' || !comment.trim() || comment.trim().length > 2000) {
      return res.status(400).json({ success: false, message: 'Review comment must be 1 to 2000 characters' });
    }
    review.comment = comment.trim();
  }

  await review.save();
  await updateApiRatingMetrics(review.api);

  res.status(200).json({ success: true, data: review, message: 'Review updated successfully' });
});

// @route   DELETE /api/reviews/:id
// @access  Private (Consumer)
exports.deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) {
    return res.status(404).json({ success: false, message: 'Review not found' });
  }

  if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Not authorized to delete this review' });
  }

  const apiId = review.api;
  await review.deleteOne();
  await updateApiRatingMetrics(apiId);

  res.status(200).json({ success: true, message: 'Review deleted successfully' });
});
