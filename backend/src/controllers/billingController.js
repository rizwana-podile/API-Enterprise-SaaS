const mongoose = require('mongoose');
const Transaction = require('../models/Transaction');
const Invoice = require('../models/Invoice');
const asyncHandler = require('../utils/asyncHandler');

exports.getBillingHistory = asyncHandler(async (req, res) => {
  const transactions = await Transaction.find({ user: req.user._id })
    .populate('api', 'name slug logo')
    .populate('plan', 'name price billingInterval')
    .sort({ createdAt: -1 });
  const invoices = await Invoice.find({ user: req.user._id })
    .populate('api', 'name slug')
    .populate('plan', 'name price')
    .sort({ createdAt: -1 });
  res.status(200).json({ success: true, transactions, invoices });
});

exports.getInvoiceDetails = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ success: false, message: 'Invalid invoice ID' });
  }
  const invoice = await Invoice.findById(req.params.id)
    .populate('user', 'name email company')
    .populate('api', 'name slug logo')
    .populate('plan', 'name price');
  if (!invoice) return res.status(404).json({ success: false, message: 'Invoice not found' });

  const ownerId = invoice.user && invoice.user._id ? invoice.user._id.toString() : String(invoice.user || '');
  if (ownerId !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Not authorized' });
  }
  res.status(200).json({ success: true, data: invoice });
});
