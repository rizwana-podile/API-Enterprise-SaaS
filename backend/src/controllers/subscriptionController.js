const Subscription = require('../models/Subscription');
const Plan = require('../models/Plan');
const API = require('../models/API');
const Transaction = require('../models/Transaction');
const Invoice = require('../models/Invoice');
const Notification = require('../models/Notification');
const crypto = require('crypto');
const mongoose = require('mongoose');
const asyncHandler = require('../utils/asyncHandler');

// @route   GET /api/subscriptions/my
// @access  Private (Consumer)
exports.getMySubscriptions = asyncHandler(async (req, res) => {
  const subscriptions = await Subscription.find({ user: req.user._id })
    .populate({
      path: 'api',
      select: 'name slug logo description version averageRating healthStatus status provider',
      populate: { path: 'provider', select: 'name company' },
    })
    .populate('plan')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: subscriptions.length,
    data: subscriptions,
  });
});

// @route   GET /api/subscriptions/check/:apiId
// @access  Private (Consumer)
exports.checkSubscription = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.apiId)) {
    return res.status(400).json({ success: false, message: 'Invalid API ID format' });
  }

  const subscription = await Subscription.findOne({
    user: req.user._id,
    api: req.params.apiId,
    status: 'active',
  }).populate('plan');

  res.status(200).json({
    success: true,
    isSubscribed: !!subscription,
    subscription,
  });
});

// @route   POST /api/subscriptions/subscribe
// @access  Private (Consumer)
exports.subscribe = asyncHandler(async (req, res) => {
  const { apiId, planId, paymentMethod = 'Stripe Test Card (4242)' } = req.body;

  if (!apiId || !planId || !mongoose.Types.ObjectId.isValid(apiId) || !mongoose.Types.ObjectId.isValid(planId)) {
    return res.status(400).json({ success: false, message: 'Valid API ID and Plan ID are required' });
  }

  if (typeof paymentMethod !== 'string' || !paymentMethod.trim()) {
    return res.status(400).json({ success: false, message: 'Payment method must be a non-empty string' });
  }

  const api = await API.findById(apiId);
  if (!api || api.status !== 'approved') {
    return res.status(404).json({ success: false, message: 'API not found or not approved' });
  }

  const plan = await Plan.findById(planId);
  if (!plan || !plan.isActive || plan.api.toString() !== apiId.toString()) {
    return res.status(404).json({ success: false, message: 'Invalid or inactive plan for this API' });
  }

  let subscription = await Subscription.findOne({ user: req.user._id, api: apiId });

  if (subscription && subscription.status === 'active' && subscription.plan.toString() === planId.toString()) {
    return res.status(400).json({ success: false, message: 'You are already subscribed to this plan' });
  }

  const wasActive = !!(subscription && subscription.status === 'active');
  const isUpgrade = wasActive;

  if (subscription) {
    subscription.plan = plan._id;
    subscription.status = 'active';
    subscription.currentPeriodLimit = plan.requestLimit;
    subscription.startDate = new Date();
    subscription.nextBillingDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    await subscription.save();
    if (!wasActive) {
      await API.findByIdAndUpdate(api._id, { $inc: { subscribersCount: 1 } });
    }
  } else {
    subscription = await Subscription.create({
      user: req.user._id,
      api: api._id,
      plan: plan._id,
      status: 'active',
      currentPeriodLimit: plan.requestLimit,
      currentPeriodUsage: 0,
      startDate: new Date(),
      nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    });

    // Increment API subscribers count
    await API.findByIdAndUpdate(api._id, { $inc: { subscribersCount: 1 } });
  }

  // If plan price > 0, generate real transaction and invoice
  let transaction = null;
  const cleanPaymentMethod = paymentMethod.trim();
  if (Number.isFinite(plan.price) && plan.price > 0) {
    const platformFee = Math.round(plan.price * 0.1 * 100) / 100;
    const providerAmount = Math.round((plan.price - platformFee) * 100) / 100;
    const invoiceNum = `INV-${Date.now().toString().slice(-6)}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    transaction = await Transaction.create({
      user: req.user._id,
      provider: api.provider,
      api: api._id,
      subscription: subscription._id,
      plan: plan._id,
      amount: plan.price,
      platformFee,
      providerAmount,
      currency: 'USD',
      status: 'succeeded',
      paymentMethod: cleanPaymentMethod,
      stripePaymentIntentId: `pi_test_${Date.now()}`,
      invoiceId: invoiceNum,
    });

    await Invoice.create({
      invoiceNumber: invoiceNum,
      transaction: transaction._id,
      user: req.user._id,
      api: api._id,
      plan: plan._id,
      amount: plan.price,
      currency: 'USD',
      status: 'paid',
      billingDetails: {
        name: req.user.name,
        email: req.user.email,
        paymentMethod,
      },
      lineItems: [
        {
          description: `${api.name} - ${plan.name} Monthly Subscription`,
          amount: plan.price,
          quantity: 1,
        },
      ],
    });

    // Notify provider of new paid subscription & revenue
    await Notification.create({
      recipient: api.provider,
      type: 'new_subscription',
      title: 'New Paid Subscriber!',
      message: `${req.user.name} subscribed to "${api.name}" on the ${plan.name} plan ($${plan.price}/mo).`,
      link: '/provider/subscribers',
    });
  } else {
    // Free plan notification
    await Notification.create({
      recipient: api.provider,
      type: 'new_subscription',
      title: 'New Subscriber',
      message: `${req.user.name} subscribed to "${api.name}" on the Free plan.`,
      link: '/provider/subscribers',
    });
  }

  // Consumer notification
  await Notification.create({
    recipient: req.user._id,
    type: 'payment_success',
    title: 'Subscription Activated',
    message: `You have successfully subscribed to "${api.name}" (${plan.name} plan). Enjoy using the API!`,
    link: '/consumer/subscriptions',
  });

  const fullSub = await Subscription.findById(subscription._id).populate('api').populate('plan');

  res.status(200).json({
    success: true,
    message: isUpgrade ? 'Plan updated successfully' : 'Subscribed successfully',
    data: fullSub,
    transaction,
  });
});

// @route   PUT /api/subscriptions/:id/cancel
// @access  Private (Consumer)
exports.cancelSubscription = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ success: false, message: 'Invalid subscription ID format' });
  }

  const subscription = await Subscription.findById(req.params.id);

  if (!subscription) {
    return res.status(404).json({ success: false, message: 'Subscription not found' });
  }

  if (subscription.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'Not authorized' });
  }

  if (subscription.status === 'cancelled') {
    return res.status(400).json({ success: false, message: 'Subscription is already cancelled' });
  }

  subscription.status = 'cancelled';
  subscription.cancelledAt = new Date();
  await subscription.save();

  // Decrement API subscribers count without dropping below 0
  await API.findOneAndUpdate(
    { _id: subscription.api, subscribersCount: { $gt: 0 } },
    { $inc: { subscribersCount: -1 } }
  );

  res.status(200).json({
    success: true,
    message: 'Subscription cancelled successfully',
    data: subscription,
  });
});
