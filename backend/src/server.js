require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const { connectDB } = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// Route imports
const authRoutes = require('./routes/auth');
const categoryRoutes = require('./routes/categories');
const apiRoutes = require('./routes/apis');
const providerRoutes = require('./routes/provider');
const adminRoutes = require('./routes/admin');
const consumerRoutes = require('./routes/consumer');
const subscriptionRoutes = require('./routes/subscriptions');
const apiKeyRoutes = require('./routes/apiKeys');
const playgroundRoutes = require('./routes/playground');
const gatewayRoutes = require('./routes/gateway');
const usageRoutes = require('./routes/usage');
const billingRoutes = require('./routes/billing');
const reviewRoutes = require('./routes/reviews');
const favoriteRoutes = require('./routes/favorites');
const reportRoutes = require('./routes/reports');
const notificationRoutes = require('./routes/notifications');

const app = express();
app.disable('x-powered-by');

const User = require('./models/User');
const { seedDatabase } = require('./seeds/seedData');

const getAllowedCorsOrigins = () => {
  const raw = process.env.CORS_ORIGIN || process.env.CLIENT_URL || '';
  const configured = raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  if (configured.length > 0) {
    return configured;
  }
  return ['http://localhost:5173', 'http://localhost:5177', 'http://127.0.0.1:5173', 'http://127.0.0.1:5177'];
};

// Database Connection
if (process.env.NODE_ENV !== 'test') {
  connectDB().then(async () => {
    try {
      const userCount = await User.countDocuments();
      if (userCount === 0) {
        console.log('[Server] Database is empty. Automatically running initial seed data...');
        await seedDatabase({ disconnect: false, exit: false, connect: false });
        console.log('[Server] Initial seed completed successfully!');
      }
    } catch (seedErr) {
      console.error('[Server] Auto-seed check error:', seedErr.message);
    }
  });
}

// Security & Parsing Middlewares
app.use(
  helmet({
    contentSecurityPolicy: false, // allow swagger-ui and inline scripts
  })
);
const allowedOrigins = getAllowedCorsOrigins();
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || process.env.NODE_ENV === 'test') {
        return callback(null, true);
      }
      if (allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: !allowedOrigins.includes('*'),
  })
);
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Global Rate Limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // Limit each IP to 1000 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', limiter);

// Swagger Documentation Route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, { explorer: true }));

// Healthcheck Route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    environment: process.env.NODE_ENV || 'development',
    uptime: `${Math.round(process.uptime())}s`,
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/apis', apiRoutes);
app.use('/api/provider', providerRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/consumer', consumerRoutes);
app.use('/api/subscriptions', subscriptionRoutes);
app.use('/api/api-keys', apiKeyRoutes);
app.use('/api/playground', playgroundRoutes);
app.use('/api/v1/gateway', gatewayRoutes);
app.use('/api/usage', usageRoutes);
app.use('/api/billing', billingRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/notifications', notificationRoutes);

// 404 Fallback for unknown API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// Centralized Error Handling Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`[Server] NexusAPI Marketplace server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    console.log(`[Docs] Swagger OpenAPI available at http://localhost:${PORT}/api-docs`);
  });
}

module.exports = app;
