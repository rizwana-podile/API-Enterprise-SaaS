const Review = require('../models/Review');
const API = require('../models/API');
const asyncHandler = require('../utils/asyncHandler');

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
  const reviews = await Review.find({ api: req.params.apiId, status: 'approved' })
    .populate('user', 'name avatar')
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, count: reviews.length, data: reviews });
});

// @route   POST /api/reviews
// @access  Private (Consumer)
exports.createReview = asyncHandler(async (req, res) => {
  const { apiId, rating, title, comment } = req.body;

  if (!apiId || !rating || !title || !comment) {
    return res.status(400).json({ success: false, message: 'Please provide API, rating, title, and comment' });
  }

  const existing = await Review.findOne({ user: req.user._id, api: apiId });
  if (existing) {
    return res.status(400).json({ success: false, message: 'You have already reviewed this API. You can edit your existing review.' });
  }

  const review = await Review.create({
    user: req.user._id,
    api: apiId,
    rating: Number(rating),
    title,
    comment,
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
  const review = await Review.findById(req.params.id);
  if (!review) {
    return res.status(404).json({ success: false, message: 'Review not found' });
  }

  if (review.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'Not authorized to edit this review' });
  }

  const { rating, title, comment } = req.body;
  if (rating) review.rating = Number(rating);
  if (title) review.title = title;
  if (comment) review.comment = comment;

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
