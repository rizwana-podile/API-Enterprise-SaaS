const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema(
  {
    invoiceNumber: {
      type: String,
      required: true,
      unique: true,
    },
    transaction: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Transaction',
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    api: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'API',
      required: true,
    },
    plan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Plan',
    },
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: 'USD',
    },
    date: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ['paid', 'unpaid', 'refunded'],
      default: 'paid',
    },
    billingDetails: {
      name: { type: String, default: '' },
      email: { type: String, default: '' },
      paymentMethod: { type: String, default: 'Stripe Test Card (4242)' },
    },
    lineItems: [
      {
        description: { type: String, required: true },
        amount: { type: Number, required: true, min: 0 },
        quantity: { type: Number, default: 1 },
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Invoice', invoiceSchema);
