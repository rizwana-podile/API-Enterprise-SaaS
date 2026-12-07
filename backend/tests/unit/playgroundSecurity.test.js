jest.mock('../../src/models/API', () => ({ findById: jest.fn(), findByIdAndUpdate: jest.fn() }));
jest.mock('../../src/models/APIEndpoint', () => ({ findById: jest.fn(), findOne: jest.fn() }));
jest.mock('../../src/models/Subscription', () => ({ findOne: jest.fn(), findByIdAndUpdate: jest.fn() }));
jest.mock('../../src/models/APIKey', () => ({ findOne: jest.fn(), findByIdAndUpdate: jest.fn() }));
jest.mock('../../src/models/UsageLog', () => ({ create: jest.fn() }));
jest.mock('axios', () => jest.fn());

const API = require('../../src/models/API');
const axios = require('axios');
const { executePlaygroundRequest, _internal } = require('../../src/controllers/playgroundController');

const mockRes = () => {
  let resolveDone;
  const done = new Promise((r) => {
    resolveDone = r;
  });
  const res = { statusCode: 200, body: null, done };
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (data) => {
    res.body = data;
    resolveDone();
    return res;
  };
  return res;
};

describe('Playground SSRF and Input Guards', () => {
  beforeEach(() => jest.clearAllMocks());

  test('blocks loopback, private, link-local metadata, and IPv6 internal hosts', () => {
    expect(_internal.isPrivateOrLoopbackHost('127.0.0.1')).toBe(true);
    expect(_internal.isPrivateOrLoopbackHost('10.12.0.5')).toBe(true);
    expect(_internal.isPrivateOrLoopbackHost('169.254.169.254')).toBe(true);
    expect(_internal.isPrivateOrLoopbackHost('192.168.1.10')).toBe(true);
    expect(_internal.isPrivateOrLoopbackHost('localhost')).toBe(true);
    expect(_internal.isPrivateOrLoopbackHost('metadata.google.internal')).toBe(true);
    expect(_internal.isPrivateOrLoopbackHost('::1')).toBe(true);
    expect(_internal.isPrivateOrLoopbackHost('api.stripe.com')).toBe(false);
  });

  test('resolveSafeTargetUrl rejects path traversal, credentials, non-http, and internal targets', () => {
    expect(_internal.resolveSafeTargetUrl('http://169.254.169.254', '/latest/meta-data')).toBeNull();
    expect(_internal.resolveSafeTargetUrl('ftp://files.example.org', '/secret')).toBeNull();
    expect(_internal.resolveSafeTargetUrl('https://user:pass@api.partner.io', '/v1/data')).toBeNull();
    expect(_internal.resolveSafeTargetUrl('https://api.partner.io/v1', '/../../admin')).toBeNull();
    expect(_internal.resolveSafeTargetUrl('https://api.partner.io/v1', '/users?active=true')).toBe(
      'https://api.partner.io/v1/users?active=true'
    );
  });

  test('sanitizeForwardHeaders strips spoofable hop-by-hop and auth headers', () => {
    const clean = _internal.sanitizeForwardHeaders({
      Host: 'evil.local',
      Cookie: 'session=abc',
      'X-Forwarded-For': '1.2.3.4',
      'X-Custom-Trace': 'trace-123',
      Accept: 'application/json',
    });
    expect(clean).toEqual({
      'X-Custom-Trace': 'trace-123',
      Accept: 'application/json',
    });
  });

  test('executePlaygroundRequest blocks unsafe HTTP methods and non-string apiKey', async () => {
    const res1 = mockRes();
    executePlaygroundRequest({ body: { apiId: 'api1', method: 'TRACE' }, headers: {} }, res1, jest.fn());
    await res1.done;
    expect(res1.statusCode).toBe(400);

    const res2 = mockRes();
    executePlaygroundRequest({ body: { apiId: 'api1', method: 'GET', apiKey: { $ne: '' } }, headers: {} }, res2, jest.fn());
    await res2.done;
    expect(res2.statusCode).toBe(400);
  });

  test('executePlaygroundRequest blocks SSRF baseUrl before calling axios', async () => {
    API.findById.mockResolvedValue({ _id: 'api1', name: 'Meta', baseUrl: 'http://169.254.169.254' });
    const res = mockRes();
    executePlaygroundRequest({ body: { apiId: 'api1', method: 'GET', path: '/latest/meta-data' }, headers: {} }, res, jest.fn());
    await res.done;
    expect(res.statusCode).toBe(400);
    expect(axios).not.toHaveBeenCalled();
  });
});
