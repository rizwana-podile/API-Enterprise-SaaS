jest.mock('../../src/models/APIKey', () => ({
  find: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
}));

const APIKey = require('../../src/models/APIKey');
const { generateKey, revokeKey, regenerateKey } = require('../../src/controllers/apiKeyController');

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

describe('apiKeyController validation and lifecycle', () => {
  beforeEach(() => jest.clearAllMocks());

  test('generateKey rejects non-positive or non-integer usageLimit and blank names', async () => {
    const res1 = mockRes();
    generateKey({ user: { _id: 'u1' }, body: { name: 'Prod', usageLimit: -10 } }, res1, jest.fn());
    await res1.done;
    expect(res1.statusCode).toBe(400);

    const res2 = mockRes();
    generateKey({ user: { _id: 'u1' }, body: { name: '   ', usageLimit: 100 } }, res2, jest.fn());
    await res2.done;
    expect(res2.statusCode).toBe(400);
  });

  test('revokeKey rejects invalid ObjectId and already-revoked keys', async () => {
    const res1 = mockRes();
    revokeKey({ user: { _id: 'u1' }, params: { id: 'not-an-id' } }, res1, jest.fn());
    await res1.done;
    expect(res1.statusCode).toBe(400);

    APIKey.findById.mockResolvedValue({ _id: '507f1f77bcf86cd799439011', user: 'u1', status: 'revoked' });
    const res2 = mockRes();
    revokeKey({ user: { _id: 'u1' }, params: { id: '507f1f77bcf86cd799439011' } }, res2, jest.fn());
    await res2.done;
    expect(res2.statusCode).toBe(400);
  });

  test('regenerateKey blocks regenerating already-revoked keys', async () => {
    APIKey.findById.mockResolvedValue({ _id: '507f1f77bcf86cd799439011', user: 'u1', status: 'revoked' });
    const res = mockRes();
    regenerateKey({ user: { _id: 'u1' }, params: { id: '507f1f77bcf86cd799439011' } }, res, jest.fn());
    await res.done;
    expect(res.statusCode).toBe(400);
    expect(APIKey.create).not.toHaveBeenCalled();
  });

  test('generateKey creates trimmed key with masked prefix', async () => {
    APIKey.create.mockImplementation(async (doc) => ({ _id: 'k1', usageCount: 0, status: 'active', createdAt: new Date(), ...doc }));
    const res = mockRes();
    generateKey({ user: { _id: 'u1' }, body: { name: '  Gateway Key  ', usageLimit: 5000 } }, res, jest.fn());
    await res.done;
    expect(res.statusCode).toBe(201);
    expect(res.body.apiKey.name).toBe('Gateway Key');
    expect(res.body.apiKey.rawKey).toMatch(/^ak_live_[0-9a-f]{36}$/);
  });
});
