const mockChain = {
  populate: jest.fn().mockReturnThis(),
  sort: jest.fn().mockReturnThis(),
  skip: jest.fn().mockReturnThis(),
  limit: jest.fn().mockResolvedValue([]),
};

jest.mock('../../src/models/API', () => ({
  countDocuments: jest.fn().mockResolvedValue(0),
  find: jest.fn(() => mockChain),
}));
jest.mock('../../src/models/Category', () => ({ findOne: jest.fn() }));
jest.mock('../../src/models/APIEndpoint', () => ({ find: jest.fn() }));
jest.mock('../../src/models/Plan', () => ({ find: jest.fn() }));
jest.mock('../../src/models/Review', () => ({ find: jest.fn() }));

const API = require('../../src/models/API');
const { getMarketplaceApis } = require('../../src/controllers/apiController');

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

describe('apiController marketplace query hardening', () => {
  beforeEach(() => jest.clearAllMocks());

  test('escapes regex metacharacters in search query to avoid RegExp crash', async () => {
    const res = mockRes();
    getMarketplaceApis({ query: { search: 'v1.0[beta](test)+' } }, res, jest.fn());
    await res.done;
    expect(res.statusCode).toBe(200);
    const queryArg = API.countDocuments.mock.calls[0][0];
    expect(queryArg.$or[0].name.$regex).toBe('v1\\.0\\[beta\\]\\(test\\)\\+');
  });

  test('clamps page >= 1 and limit <= 50', async () => {
    const res = mockRes();
    getMarketplaceApis({ query: { page: '-4', limit: '5000' } }, res, jest.fn());
    await res.done;
    expect(res.statusCode).toBe(200);
    expect(res.body.currentPage).toBe(1);
    expect(mockChain.skip).toHaveBeenCalledWith(0);
    expect(mockChain.limit).toHaveBeenCalledWith(50);
  });

  test('rejects invalid or out-of-range rating filter', async () => {
    const res = mockRes();
    getMarketplaceApis({ query: { rating: '99' } }, res, jest.fn());
    await res.done;
    expect(res.statusCode).toBe(400);
  });
});
