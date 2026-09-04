const Category = require('../models/Category');
const API = require('../models/API');
const asyncHandler = require('../utils/asyncHandler');

// @route   GET /api/categories
// @access  Public
exports.getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({ order: 1, name: 1 });

  // Enrich with live approved API count
  const categoriesWithCounts = await Promise.all(
    categories.map(async (cat) => {
      const apiCount = await API.countDocuments({
        category: cat._id,
        status: 'approved',
      });
      return {
        ...cat.toObject(),
        apiCount,
      };
    })
  );

  res.status(200).json({
    success: true,
    count: categoriesWithCounts.length,
    data: categoriesWithCounts,
  });
});

// @route   POST /api/categories
// @access  Private (Admin)
exports.createCategory = asyncHandler(async (req, res) => {
  const { name, description, icon, isFeatured, order } = req.body;

  if (!name) {
    return res.status(400).json({ success: false, message: 'Category name is required' });
  }

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const category = await Category.create({
    name,
    slug,
    description: description || '',
    icon: icon || 'Layers',
    isFeatured: isFeatured !== undefined ? isFeatured : true,
    order: order || 0,
  });

  res.status(201).json({
    success: true,
    data: category,
  });
});

// @route   PUT /api/categories/:id
// @access  Private (Admin)
exports.updateCategory = asyncHandler(async (req, res) => {
  const { name, description, icon, isFeatured, order } = req.body;

  let updateFields = {};
  if (name) {
    updateFields.name = name;
    updateFields.slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }
  if (description !== undefined) updateFields.description = description;
  if (icon !== undefined) updateFields.icon = icon;
  if (isFeatured !== undefined) updateFields.isFeatured = isFeatured;
  if (order !== undefined) updateFields.order = order;

  const category = await Category.findByIdAndUpdate(req.params.id, updateFields, {
    new: true,
    runValidators: true,
  });

  if (!category) {
    return res.status(404).json({ success: false, message: 'Category not found' });
  }

  res.status(200).json({
    success: true,
    data: category,
  });
});

// @route   DELETE /api/categories/:id
// @access  Private (Admin)
exports.deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    return res.status(404).json({ success: false, message: 'Category not found' });
  }

  // Check if any API is using this category
  const apisCount = await API.countDocuments({ category: req.params.id });
  if (apisCount > 0) {
    return res.status(400).json({
      success: false,
      message: `Cannot delete category: ${apisCount} API(s) are assigned to this category. Please reassign them first.`,
    });
  }

  await category.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Category deleted successfully',
  });
});
