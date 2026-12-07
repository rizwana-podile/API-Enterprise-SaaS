const API = require('../models/API');
const Category = require('../models/Category');
const APIEndpoint = require('../models/APIEndpoint');
const Plan = require('../models/Plan');
const Review = require('../models/Review');
const asyncHandler = require('../utils/asyncHandler');

const MAX_LIMIT = 50;
const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// @route   GET /api/apis
// @access  Public
exports.getMarketplaceApis = asyncHandler(async (req, res) => {
  const { search, category, pricing, rating, sort, page = 1, limit = 9 } = req.query;

  let query = { status: 'approved', visibility: 'public' };

  // Category filter by ID or Slug
  if (typeof category === 'string' && category.trim() && category !== 'all') {
    const cleanCat = category.trim();
    if (cleanCat.match(/^[0-9a-fA-F]{24}$/)) {
      query.category = cleanCat;
    } else {
      const catObj = await Category.findOne({ slug: cleanCat });
      if (catObj) {
        query.category = catObj._id;
      }
    }
  }

  // Pricing filter
  if (typeof pricing === 'string') {
    if (pricing === 'free') {
      query.pricingType = 'free';
    } else if (pricing === 'paid') {
      query.pricingType = { $in: ['paid', 'freemium'] };
    }
  }

  // Rating filter
  if (rating !== undefined && rating !== '') {
    const numericRating = Number(rating);
    if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
      return res.status(400).json({ success: false, message: 'Rating filter must be between 1 and 5' });
    }
    query.averageRating = { $gte: numericRating };
  }

  // Search filter (escaped regex to prevent ReDoS/SyntaxError)
  if (typeof search === 'string' && search.trim()) {
    const escaped = escapeRegex(search.trim().slice(0, 100));
    const rx = new RegExp(escaped, 'i');
    query.$or = [
      { name: { $regex: escaped, $options: 'i' } },
      { description: { $regex: escaped, $options: 'i' } },
      { tags: { $in: [rx] } },
    ];
  }

  // Sorting
  let sortOption = { subscribersCount: -1, totalCalls: -1 }; // default: popular
  if (sort === 'newest') {
    sortOption = { createdAt: -1 };
  } else if (sort === 'rating') {
    sortOption = { averageRating: -1, reviewCount: -1 };
  } else if (sort === 'name') {
    sortOption = { name: 1 };
  }

  const parsedPage = parseInt(page, 10);
  const parsedLimit = parseInt(limit, 10);
  const pageNum = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const limitNum = Number.isFinite(parsedLimit) && parsedLimit > 0 ? Math.min(parsedLimit, MAX_LIMIT) : 9;
  const skip = (pageNum - 1) * limitNum;

  const total = await API.countDocuments(query);
  const apis = await API.find(query)
    .populate('category', 'name slug icon')
    .populate('provider', 'name company avatar')
    .sort(sortOption)
    .skip(skip)
    .limit(limitNum);

  res.status(200).json({
    success: true,
    count: apis.length,
    total,
    totalPages: Math.ceil(total / limitNum),
    currentPage: pageNum,
    data: apis,
  });
});

// @route   GET /api/apis/featured
// @access  Public
exports.getFeaturedApis = asyncHandler(async (req, res) => {
  const apis = await API.find({ status: 'approved', visibility: 'public' })
    .populate('category', 'name slug icon')
    .populate('provider', 'name company avatar')
    .sort({ subscribersCount: -1, totalCalls: -1 })
    .limit(6);

  res.status(200).json({
    success: true,
    count: apis.length,
    data: apis,
  });
});

// @route   GET /api/apis/:slug
// @access  Public
exports.getApiBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;

  let api = await API.findOne({ slug })
    .populate('category', 'name slug icon description')
    .populate('provider', 'name company avatar bio website');

  if (!api) {
    // Attempt find by ID
    if (slug.match(/^[0-9a-fA-F]{24}$/)) {
      api = await API.findById(slug)
        .populate('category', 'name slug icon description')
        .populate('provider', 'name company avatar bio website');
    }
  }

  if (!api) {
    return res.status(404).json({ success: false, message: 'API not found' });
  }

  // Fetch endpoints
  const endpoints = await APIEndpoint.find({ api: api._id, isLive: true }).sort({ order: 1, name: 1 });

  // Fetch plans
  const plans = await Plan.find({ api: api._id, isActive: true }).sort({ price: 1 });

  // Fetch reviews
  const reviews = await Review.find({ api: api._id, status: 'approved' })
    .populate('user', 'name avatar')
    .sort({ createdAt: -1 });

  // Rating breakdown
  const ratingCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach((r) => {
    if (ratingCounts[r.rating] !== undefined) {
      ratingCounts[r.rating]++;
    }
  });

  res.status(200).json({
    success: true,
    data: {
      ...api.toObject(),
      endpoints,
      plans,
      reviews,
      ratingDistribution: ratingCounts,
    },
  });
});
