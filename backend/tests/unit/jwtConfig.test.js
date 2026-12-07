const { getJwtSecret } = require('../../src/config/jwt');

describe('NexusAPI JWT secret resolution', () => {
  const prevSecret = process.env.JWT_SECRET;
  const prevEnv = process.env.NODE_ENV;

  afterEach(() => {
    if (prevSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = prevSecret;
    if (prevEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = prevEnv;
  });

  test('throws in production when JWT_SECRET is missing', () => {
    delete process.env.JWT_SECRET;
    process.env.NODE_ENV = 'production';
    expect(() => getJwtSecret()).toThrow(/JWT_SECRET environment variable/);
  });

  test('returns configured secret and ephemeral dev secret outside production', () => {
    delete process.env.JWT_SECRET;
    process.env.NODE_ENV = 'test';
    expect(getJwtSecret().length).toBeGreaterThanOrEqual(32);

    process.env.JWT_SECRET = 'nexus-explicit-secret';
    expect(getJwtSecret()).toBe('nexus-explicit-secret');
  });
});
