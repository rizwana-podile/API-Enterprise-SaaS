const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/server');
const User = require('../src/models/User');
const Category = require('../src/models/Category');
const API = require('../src/models/API');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe('API Marketplace Backend Test Suite', () => {
  let consumerToken = '';
  let providerToken = '';
  let adminToken = '';
  let testCategory = null;
  let testApi = null;

  test('GET /api/health should return 200 and healthy status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('healthy');
  });

  test('POST /api/auth/register should register a consumer user', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Test Consumer',
      email: 'test_consumer@example.com',
      password: 'Password@123',
      role: 'consumer',
    });
    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.token).toBeDefined();
    expect(res.body.user.role).toBe('consumer');
    consumerToken = res.body.token;
  });

  test('POST /api/auth/register should register a provider user', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Test Provider',
      email: 'test_provider@example.com',
      password: 'Password@123',
      role: 'provider',
      company: 'Test Labs',
    });
    expect(res.statusCode).toBe(201);
    expect(res.body.token).toBeDefined();
    expect(res.body.user.role).toBe('provider');
    providerToken = res.body.token;
  });

  test('POST /api/auth/login should authenticate user with correct credentials', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'test_consumer@example.com',
      password: 'Password@123',
    });
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.token).toBeDefined();
  });

  test('POST /api/auth/login should reject incorrect password', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'test_consumer@example.com',
      password: 'WrongPassword!',
    });
    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
  });

  test('GET /api/auth/me should return current user with valid token', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${consumerToken}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.user.email).toBe('test_consumer@example.com');
  });

  test('Category and API setup for Marketplace', async () => {
    testCategory = await Category.create({
      name: 'Cloud Infrastructure',
      slug: 'cloud-infrastructure',
      icon: 'Server',
      description: 'Cloud compute and storage APIs',
    });

    const providerUser = await User.findOne({ email: 'test_provider@example.com' });

    testApi = await API.create({
      name: 'CloudDNS Pro API',
      slug: 'clouddns-pro-api',
      description: 'Enterprise fast DNS management',
      category: testCategory._id,
      provider: providerUser._id,
      status: 'approved',
      visibility: 'public',
      pricingType: 'freemium',
    });

    expect(testApi._id).toBeDefined();
  });

  test('GET /api/categories should return categories list', async () => {
    const res = await request(app).get('/api/categories');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  test('GET /api/apis should return approved marketplace APIs', async () => {
    const res = await request(app).get('/api/apis');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  test('GET /api/apis/:slug should return API details', async () => {
    const res = await request(app).get(`/api/apis/${testApi.slug}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.data.name).toBe('CloudDNS Pro API');
  });

  test('POST /api/playground/execute should run test request and return latency and status', async () => {
    const res = await request(app)
      .post('/api/playground/execute')
      .set('Authorization', `Bearer ${consumerToken}`)
      .send({
        apiId: testApi._id.toString(),
        method: 'GET',
        path: '/status',
        parameters: { region: 'us-east-1' },
      });
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.responseTimeMs).toBeGreaterThanOrEqual(0);
  });

  test('Role authorization: Consumer cannot access /api/admin/overview', async () => {
    const res = await request(app)
      .get('/api/admin/overview')
      .set('Authorization', `Bearer ${consumerToken}`);
    expect(res.statusCode).toBe(403);
  });
});
