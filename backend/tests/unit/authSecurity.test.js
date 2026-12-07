const jwt = require('jsonwebtoken');

jest.mock('../../src/models/User', () => ({
  findById: jest.fn(),
  findOne: jest.fn(),
  create: jest.fn(),
  findByIdAndUpdate: jest.fn(),
}));

const User = require('../../src/models/User');
const { getJwtSecret, getJwtExpiresIn } = require('../../src/config/jwt');
const { protect, authorize } = require('../../src/middleware/auth');
const authController = require('../../src/controllers/authController');

const createMockRes = () => {
  const res = {
    statusCode: 200,
    body: null,
    status: jest.fn(function status(code) {
      this.statusCode = code;
      return this;
    }),
    json: jest.fn(function json(payload) {
      this.body = payload;
      return this;
    }),
  };
  return res;
};

describe('Auth & JWT Security Hardening', () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
    jest.clearAllMocks();
  });

  test('getJwtSecret throws in production when JWT_SECRET is missing', () => {
    process.env.NODE_ENV = 'production';
    delete process.env.JWT_SECRET;
    expect(() => getJwtSecret()).toThrow('JWT_SECRET environment variable must be configured in production');
  });

  test('getJwtSecret returns configured secret and getJwtExpiresIn returns default', () => {
    process.env.NODE_ENV = 'production';
    process.env.JWT_SECRET = 'prod-strong-secret-value';
    delete process.env.JWT_EXPIRES_IN;
    expect(getJwtSecret()).toBe('prod-strong-secret-value');
    expect(getJwtExpiresIn()).toBe('7d');
  });

  test('protect rejects missing or malformed Authorization header', async () => {
    const req = { headers: { authorization: 'Bearer   ' } };
    const res = createMockRes();
    const next = jest.fn();

    await protect(req, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  test('protect rejects suspended users even with valid JWT', async () => {
    process.env.JWT_SECRET = 'test-secret';
    const token = jwt.sign({ id: 'u1', role: 'consumer' }, 'test-secret');
    User.findById.mockReturnValue({
      select: jest.fn().mockResolvedValue({ _id: 'u1', role: 'consumer', status: 'suspended' }),
    });

    const req = { headers: { authorization: `Bearer ${token}` } };
    const res = createMockRes();
    const next = jest.fn();

    await protect(req, res, next);
    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
  });

  test('authorize rejects unauthorized role and allows matching role', () => {
    const middleware = authorize('admin');
    const res = createMockRes();
    const next = jest.fn();

    middleware({ user: { role: 'consumer' } }, res, next);
    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();

    middleware({ user: { role: 'admin' } }, res, next);
    expect(next).toHaveBeenCalledTimes(1);
  });

  test('register rejects non-string email object (NoSQL injection guard)', async () => {
    const req = {
      body: { name: 'Alice', email: { $ne: null }, password: 'Password123' },
    };
    const res = createMockRes();
    const next = jest.fn();

    await authController.register(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(User.findOne).not.toHaveBeenCalled();
  });

  test('register rejects passwords shorter than 6 characters', async () => {
    const req = {
      body: { name: 'Alice', email: 'alice@example.com', password: '123' },
    };
    const res = createMockRes();
    const next = jest.fn();

    await authController.register(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.body.message).toMatch(/at least 6 characters/i);
  });

  test('updateProfile blocks javascript: URLs in website and avatar', async () => {
    const req = {
      user: { id: 'u1' },
      body: { website: 'javascript:alert(1)' },
    };
    const res = createMockRes();
    const next = jest.fn();

    await authController.updateProfile(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(User.findByIdAndUpdate).not.toHaveBeenCalled();

    const avatarReq = {
      user: { id: 'u1' },
      body: { avatar: 'data:text/html,<script>alert(1)</script>' },
    };
    const avatarRes = createMockRes();
    await authController.updateProfile(avatarReq, avatarRes, next);
    expect(avatarRes.status).toHaveBeenCalledWith(400);
  });
});
