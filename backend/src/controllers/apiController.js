const API = require('../models/API');
const Category = require('../models/Category');
const APIEndpoint = require('../models/APIEndpoint');
const Plan = require('../models/Plan');
const Review = require('../models/Review');
const asyncHandler = require('../utils/asyncHandler');

// @route   GET /api/apis
// @access  Public
exports.getMarketplaceApis = asyncHandler(async (req, res) => {
  const { search, category, pricing, rating, sort, page = 1, limit = 9 } = req.query;

  let query = { status: 'approved', visibility: 'public' };

  // Category filter by ID or Slug
  if (category && category !== 'all') {
    if (category.match(/^[0-9a-fA-F]{24}$/)) {
      query.category = category;
    } else {
      const catObj = await Category.findOne({ slug: category });
      if (catObj) {
        query.category = catObj._id;
      }
    }
  }

  // Pricing filter
  if (pricing) {
    if (pricing === 'free') {
      query.pricingType = 'free';
    } else if (pricing === 'paid') {
      query.pricingType = { $in: ['paid', 'freemium'] };
    }
  }

  // Rating filter
  if (rating) {
    query.averageRating = { $gte: Number(rating) };
  }

  // Search filter (text search or regex on name / description / tags)
  if (search && search.trim()) {
    const s = search.trim();
    query.$or = [
      { name: { $regex: s, $options: 'i' } },
      { description: { $regex: s, $options: 'i' } },
      { tags: { $in: [new RegExp(s, 'i')] } },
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

  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 9;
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
