const mongoose = require('mongoose');
const Category = require('../models/Category');
const API = require('../models/API');
const asyncHandler = require('../utils/asyncHandler');

const toSlug = (name) => String(name).trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

exports.getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({ order: 1, name: 1 });
  const categoriesWithCounts = await Promise.all(
    categories.map(async (cat) => {
      const apiCount = await API.countDocuments({ category: cat._id, status: 'approved' });
      return { ...(typeof cat.toObject === 'function' ? cat.toObject() : cat), apiCount };
    })
  );
  res.status(200).json({ success: true, count: categoriesWithCounts.length, data: categoriesWithCounts });
});

exports.createCategory = asyncHandler(async (req, res) => {
  const { name, description, icon, isFeatured, order } = req.body || {};
  if (typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ success: false, message: 'Category name is required' });
  }
  const slug = toSlug(name);
  if (!slug) {
    return res.status(400).json({ success: false, message: 'Category name must contain alphanumeric characters' });
  }
  const parsedOrder = order === undefined ? 0 : Number(order);
  if (!Number.isInteger(parsedOrder) || parsedOrder < 0) {
    return res.status(400).json({ success: false, message: 'Category order must be a non-negative integer' });
  }
  const category = await Category.create({
    name: name.trim(),
    slug,
    description: typeof description === 'string' ? description.trim() : '',
    icon: typeof icon === 'string' && icon.trim() ? icon.trim() : 'Layers',
    isFeatured: isFeatured !== undefined ? Boolean(isFeatured) : true,
    order: parsedOrder,
  });
  res.status(201).json({ success: true, data: category });
});

exports.updateCategory = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ success: false, message: 'Invalid category ID' });
  }
  const { name, description, icon, isFeatured, order } = req.body || {};
  const updateFields = {};
  if (name !== undefined) {
    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Category name cannot be empty' });
    }
    const slug = toSlug(name);
    if (!slug) {
      return res.status(400).json({ success: false, message: 'Category name must contain alphanumeric characters' });
    }
    updateFields.name = name.trim();
    updateFields.slug = slug;
  }
  if (description !== undefined) updateFields.description = typeof description === 'string' ? description.trim() : '';
  if (icon !== undefined && typeof icon === 'string' && icon.trim()) updateFields.icon = icon.trim();
  if (isFeatured !== undefined) updateFields.isFeatured = Boolean(isFeatured);
  if (order !== undefined) {
    const parsedOrder = Number(order);
    if (!Number.isInteger(parsedOrder) || parsedOrder < 0) {
      return res.status(400).json({ success: false, message: 'Category order must be a non-negative integer' });
    }
    updateFields.order = parsedOrder;
  }
  const category = await Category.findByIdAndUpdate(req.params.id, updateFields, { new: true, runValidators: true });
  if (!category) return res.status(404).json({ success: false, message: 'Category not found' });
  res.status(200).json({ success: true, data: category });
});

exports.deleteCategory = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ success: false, message: 'Invalid category ID' });
  }
  const category = await Category.findById(req.params.id);
  if (!category) return res.status(404).json({ success: false, message: 'Category not found' });
  const apisCount = await API.countDocuments({ category: req.params.id });
  if (apisCount > 0) {
    return res.status(400).json({
      success: false,
      message: `Cannot delete category: ${apisCount} API(s) are assigned to this category. Please reassign them first.`,
    });
  }
  await category.deleteOne();
  res.status(200).json({ success: true, message: 'Category deleted successfully' });
});
