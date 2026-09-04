require('dotenv').config();
const mongoose = require('mongoose');
const crypto = require('crypto');
const { connectDB, disconnectDB } = require('../config/db');

// Models
const User = require('../models/User');
const Category = require('../models/Category');
const API = require('../models/API');
const APIEndpoint = require('../models/APIEndpoint');
const Plan = require('../models/Plan');
const Subscription = require('../models/Subscription');
const APIKey = require('../models/APIKey');
const UsageLog = require('../models/UsageLog');
const Transaction = require('../models/Transaction');
const Invoice = require('../models/Invoice');
const Review = require('../models/Review');
const Favorite = require('../models/Favorite');
const Report = require('../models/Report');
const Notification = require('../models/Notification');
const PlatformSetting = require('../models/PlatformSetting');

// Data imports
const usersData = require('./data/users');
const categoriesData = require('./data/categories');
const getApisData = require('./data/apis');

const hashKey = (key) => crypto.createHash('sha256').update(key).digest('hex');

const runSeed = async ({ disconnect = true, exit = true, connect = true } = {}) => {
  try {
    if (connect && mongoose.connection.readyState !== 1) {
      await connectDB();
    }
    console.log('[Seed] Database ready. Seeding demo collections...');

    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      API.deleteMany({}),
      APIEndpoint.deleteMany({}),
      Plan.deleteMany({}),
      Subscription.deleteMany({}),
      APIKey.deleteMany({}),
      UsageLog.deleteMany({}),
      Transaction.deleteMany({}),
      Invoice.deleteMany({}),
      Review.deleteMany({}),
      Favorite.deleteMany({}),
      Report.deleteMany({}),
      Notification.deleteMany({}),
      PlatformSetting.deleteMany({}),
    ]);

    console.log('[Seed] Creating platform settings...');
    await PlatformSetting.create({
      marketplaceName: 'NexusAPI Marketplace',
      commissionRatePercentage: 10,
      supportEmail: 'support@nexusapi.io',
      sandboxMode: true,
    });

    console.log('[Seed] Inserting users...');
    const createdUsers = [];
    for (const u of usersData) {
      const user = await User.create(u);
      createdUsers.push(user);
    }

    const admin = createdUsers.find((u) => u.role === 'admin');
    const provider1 = createdUsers.find((u) => u.email === 'provider@apimarket.com');
    const provider2 = createdUsers.find((u) => u.email === 'ai_labs@apimarket.com');
    const consumer1 = createdUsers.find((u) => u.email === 'consumer@apimarket.com');
    const consumer2 = createdUsers.find((u) => u.email === 'sarah@apimarket.com');

    console.log('[Seed] Inserting categories...');
    const createdCategories = await Category.insertMany(categoriesData);
    const catMap = {};
    createdCategories.forEach((c) => { catMap[c.slug] = c._id; });

    console.log('[Seed] Inserting APIs, endpoints, and plans...');
    const apisConfig = getApisData(catMap, provider1._id, provider2._id);
    const apiMap = {};
    const planMap = {};

    for (const item of apisConfig) {
      const api = await API.create(item.api);
      apiMap[api.slug] = api;

      if (item.endpoints && item.endpoints.length > 0) {
        const endpointsToInsert = item.endpoints.map((ep) => ({ ...ep, api: api._id }));
        await APIEndpoint.insertMany(endpointsToInsert);
      }

      if (item.plans && item.plans.length > 0) {
        for (const pl of item.plans) {
          const plan = await Plan.create({ ...pl, api: api._id });
          planMap[`${api.slug}_${pl.name}`] = plan;
        }
      }
    }

    console.log('[Seed] Creating subscriptions...');
    // Alex subscriptions
    const sub1 = await Subscription.create({
      user: consumer1._id,
      api: apiMap['openweather-pro-api']._id,
      plan: planMap['openweather-pro-api_Pro']._id,
      status: 'active',
      startDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      nextBillingDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      currentPeriodUsage: 480,
      currentPeriodLimit: planMap['openweather-pro-api_Pro'].requestLimit,
    });

    const sub2 = await Subscription.create({
      user: consumer1._id,
      api: apiMap['neuralvision-ai-api']._id,
      plan: planMap['neuralvision-ai-api_Free']._id,
      status: 'active',
      startDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
      nextBillingDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
      currentPeriodUsage: 22,
      currentPeriodLimit: planMap['neuralvision-ai-api_Free'].requestLimit,
    });

    const sub3 = await Subscription.create({
      user: consumer1._id,
      api: apiMap['cryptopulse-market-data-api']._id,
      plan: planMap['cryptopulse-market-data-api_Pro']._id,
      status: 'active',
      startDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      nextBillingDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
      currentPeriodUsage: 1250,
      currentPeriodLimit: planMap['cryptopulse-market-data-api_Pro'].requestLimit,
    });

    // Sarah subscriptions
    const sub4 = await Subscription.create({
      user: consumer2._id,
      api: apiMap['openweather-pro-api']._id,
      plan: planMap['openweather-pro-api_Free']._id,
      status: 'active',
      currentPeriodUsage: 45,
      currentPeriodLimit: planMap['openweather-pro-api_Free'].requestLimit,
    });

    const sub5 = await Subscription.create({
      user: consumer2._id,
      api: apiMap['fastauth-identity-mfa-api']._id,
      plan: planMap['fastauth-identity-mfa-api_Pro']._id,
      status: 'active',
      currentPeriodUsage: 310,
      currentPeriodLimit: planMap['fastauth-identity-mfa-api_Pro'].requestLimit,
    });

    console.log('[Seed] Creating API keys...');
    await APIKey.create({
      user: consumer1._id,
      name: 'Production Web App Key',
      keyHash: hashKey('ak_live_7b948a31e0f82d49c612'),
      maskedKey: 'ak_live_7b94...c612',
      status: 'active',
      usageLimit: 50000,
      usageCount: 480,
      lastUsedAt: new Date(),
    });

    await APIKey.create({
      user: consumer1._id,
      name: 'Mobile iOS Client Service',
      keyHash: hashKey('ak_live_fa829103c8471b56d390'),
      maskedKey: 'ak_live_fa82...d390',
      status: 'active',
      usageLimit: 20000,
      usageCount: 120,
      lastUsedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    });

    await APIKey.create({
      user: consumer2._id,
      name: 'Trading Bot Production Key',
      keyHash: hashKey('ak_live_99d1283eac718290f114'),
      maskedKey: 'ak_live_99d1...f114',
      status: 'active',
      usageLimit: 100000,
      usageCount: 355,
      lastUsedAt: new Date(),
    });

    console.log('[Seed] Creating transactions and invoices...');
    const tx1 = await Transaction.create({
      user: consumer1._id,
      provider: provider1._id,
      api: apiMap['openweather-pro-api']._id,
      subscription: sub1._id,
      plan: planMap['openweather-pro-api_Pro']._id,
      amount: 29,
      platformFee: 2.9,
      providerAmount: 26.1,
      currency: 'USD',
      status: 'succeeded',
      paymentMethod: 'Credit Card (Stripe Test)',
      stripePaymentIntentId: 'pi_test_10928491028',
      invoiceId: 'INV-2025-00101',
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    });

    await Invoice.create({
      invoiceNumber: 'INV-2025-00101',
      transaction: tx1._id,
      user: consumer1._id,
      api: apiMap['openweather-pro-api']._id,
      plan: planMap['openweather-pro-api_Pro']._id,
      amount: 29,
      currency: 'USD',
      status: 'paid',
      date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      billingDetails: { name: consumer1.name, email: consumer1.email, paymentMethod: 'Mastercard ending in 4242' },
      lineItems: [{ description: 'OpenWeather Pro API - Pro Plan (Monthly)', amount: 29, quantity: 1 }],
    });

    const tx2 = await Transaction.create({
      user: consumer1._id,
      provider: provider1._id,
      api: apiMap['cryptopulse-market-data-api']._id,
      subscription: sub3._id,
      plan: planMap['cryptopulse-market-data-api_Pro']._id,
      amount: 39,
      platformFee: 3.9,
      providerAmount: 35.1,
      currency: 'USD',
      status: 'succeeded',
      paymentMethod: 'Credit Card (Stripe Test)',
      stripePaymentIntentId: 'pi_test_10928491044',
      invoiceId: 'INV-2025-00102',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    });

    await Invoice.create({
      invoiceNumber: 'INV-2025-00102',
      transaction: tx2._id,
      user: consumer1._id,
      api: apiMap['cryptopulse-market-data-api']._id,
      plan: planMap['cryptopulse-market-data-api_Pro']._id,
      amount: 39,
      currency: 'USD',
      status: 'paid',
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      billingDetails: { name: consumer1.name, email: consumer1.email, paymentMethod: 'Visa ending in 8891' },
      lineItems: [{ description: 'CryptoPulse Market Data API - Pro Tier', amount: 39, quantity: 1 }],
    });

    const tx3 = await Transaction.create({
      user: consumer2._id,
      provider: provider2._id,
      api: apiMap['fastauth-identity-mfa-api']._id,
      subscription: sub5._id,
      plan: planMap['fastauth-identity-mfa-api_Pro']._id,
      amount: 35,
      platformFee: 3.5,
      providerAmount: 31.5,
      currency: 'USD',
      status: 'succeeded',
      paymentMethod: 'Credit Card (Stripe Test)',
      stripePaymentIntentId: 'pi_test_10928491089',
      invoiceId: 'INV-2025-00103',
      createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    });

    await Invoice.create({
      invoiceNumber: 'INV-2025-00103',
      transaction: tx3._id,
      user: consumer2._id,
      api: apiMap['fastauth-identity-mfa-api']._id,
      plan: planMap['fastauth-identity-mfa-api_Pro']._id,
      amount: 35,
      currency: 'USD',
      status: 'paid',
      date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
      billingDetails: { name: consumer2.name, email: consumer2.email, paymentMethod: 'Amex ending in 1002' },
      lineItems: [{ description: 'FastAuth Identity & MFA API - Pro Tier', amount: 35, quantity: 1 }],
    });

    console.log('[Seed] Creating 80 realistic Usage Logs for analytics charts...');
    const endpointsList = [
      { api: apiMap['openweather-pro-api']._id, path: '/current', method: 'GET' },
      { api: apiMap['openweather-pro-api']._id, path: '/forecast', method: 'GET' },
      { api: apiMap['neuralvision-ai-api']._id, path: '/classify', method: 'POST' },
      { api: apiMap['cryptopulse-market-data-api']._id, path: '/tickers', method: 'GET' },
      { api: apiMap['cryptopulse-market-data-api']._id, path: '/convert', method: 'GET' },
      { api: apiMap['fastauth-identity-mfa-api']._id, path: '/mfa/generate', method: 'POST' },
      { api: apiMap['geolocator-global-ip-api']._id, path: '/ip-lookup', method: 'GET' },
    ];

    const logs = [];
    for (let i = 0; i < 80; i++) {
      const ep = endpointsList[Math.floor(Math.random() * endpointsList.length)];
      const randomDaysAgo = Math.floor(Math.random() * 28);
      const randomHoursAgo = Math.floor(Math.random() * 24);
      const logTime = new Date();
      logTime.setDate(logTime.getDate() - randomDaysAgo);
      logTime.setHours(logTime.getHours() - randomHoursAgo);

      const isError = Math.random() < 0.04;
      const statusCode = isError ? 429 : 200;
      const responseTimeMs = Math.floor(Math.random() * 95) + 32;

      logs.push({
        user: i % 2 === 0 ? consumer1._id : consumer2._id,
        api: ep.api,
        endpointPath: ep.path,
        method: ep.method,
        statusCode,
        responseTimeMs,
        ipAddress: '127.0.0.1',
        userAgent: 'NexusAPI-Client/2.0',
        timestamp: logTime,
      });
    }
    await UsageLog.insertMany(logs);

    console.log('[Seed] Creating reviews...');
    await Review.insertMany([
      {
        user: consumer1._id,
        api: apiMap['openweather-pro-api']._id,
        rating: 5,
        title: 'Extremely accurate and fast weather data',
        comment: 'We integrated OpenWeather Pro into our logistics tracking portal and the precision has saved our drivers countless delays.',
        status: 'approved',
      },
      {
        user: consumer2._id,
        api: apiMap['openweather-pro-api']._id,
        rating: 5,
        title: 'Rock solid reliability',
        comment: 'Flawless 99.99% uptime so far. The 5-day forecast response time averages under 50ms.',
        status: 'approved',
      },
      {
        user: consumer1._id,
        api: apiMap['neuralvision-ai-api']._id,
        rating: 5,
        title: 'Superb OCR accuracy for receipts and invoices',
        comment: 'Extracts tabular receipts and itemized invoices with near 100% confidence. Highly recommended.',
        status: 'approved',
      },
      {
        user: consumer2._id,
        api: apiMap['cryptopulse-market-data-api']._id,
        rating: 5,
        title: 'Essential for algorithmic crypto trading',
        comment: 'The spot prices feed and OHLCV historical depth are unmatched. Low latency and clear parameter docs.',
        status: 'approved',
      },
      {
        user: consumer1._id,
        api: apiMap['fastauth-identity-mfa-api']._id,
        rating: 5,
        title: 'Streamlined MFA in under 15 minutes',
        comment: 'Implemented TOTP generation into our backend without maintaining complex cryptographic vaults.',
        status: 'approved',
      },
    ]);

    console.log('[Seed] Creating favorites...');
    await Favorite.insertMany([
      { user: consumer1._id, api: apiMap['openweather-pro-api']._id },
      { user: consumer1._id, api: apiMap['cryptopulse-market-data-api']._id },
      { user: consumer2._id, api: apiMap['fastauth-identity-mfa-api']._id },
    ]);

    console.log('[Seed] Creating demo reports for Admin moderation...');
    await Report.create({
      user: consumer2._id,
      api: apiMap['geolocator-global-ip-api']._id,
      reason: 'incorrect_docs',
      details: 'The sample response in documentation has an outdated postal code format for UK addresses.',
      status: 'pending',
    });

    console.log('[Seed] Creating notifications...');
    await Notification.insertMany([
      {
        recipient: provider1._id,
        type: 'api_approved',
        title: 'API Approved & Live!',
        message: 'Your API "OpenWeather Pro API" has been verified and published to the marketplace.',
        link: '/api/openweather-pro-api',
      },
      {
        recipient: provider1._id,
        type: 'new_subscription',
        title: 'New Pro Subscriber',
        message: 'Alex Johnson subscribed to OpenWeather Pro ($29/month).',
        link: '/provider/subscribers',
      },
      {
        recipient: consumer1._id,
        type: 'payment_success',
        title: 'Payment Receipt',
        message: 'Invoice INV-2025-00101 for $29.00 has been paid successfully.',
        link: '/consumer/billing',
      },
    ]);

    console.log('----------------------------------------------------');
    console.log('✅ NexusAPI Marketplace Seed Completed Successfully!');
    console.log('----------------------------------------------------');
    console.log('Demo Credentials:');
    console.log('Admin:     admin@apimarket.com    / Admin@123456');
    console.log('Provider:  provider@apimarket.com / Provider@123456 (CloudTech Solutions)');
    console.log('Provider:  ai_labs@apimarket.com  / Provider@123456 (NeuralForge AI)');
    console.log('Consumer:  consumer@apimarket.com / Consumer@123456 (Alex Johnson)');
    console.log('Consumer:  sarah@apimarket.com    / Consumer@123456 (Sarah Chen)');
    console.log('----------------------------------------------------');

    if (disconnect) {
      await disconnectDB();
    }
    if (exit) {
      process.exit(0);
    }
  } catch (err) {
    console.error('❌ Error during seeding:', err);
    if (disconnect) {
      await disconnectDB();
    }
    if (exit) {
      process.exit(1);
    }
    throw err;
  }
};

if (require.main === module) {
  runSeed();
}

module.exports = { seedDatabase: runSeed };
