const mockUserChain = {
  select: jest.fn().mockReturnThis(),
  sort: jest.fn().mockReturnThis(),
  skip: jest.fn().mockReturnThis(),
  limit: jest.fn().mockResolvedValue([]),
};

jest.mock('../../src/models/User', () => ({
  countDocuments: jest.fn().mockResolvedValue(0),
  find: jest.fn(() => mockUserChain),
  findOne: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
}));
jest.mock('../../src/models/API', () => ({}));
jest.mock('../../src/models/Category', () => ({}));
jest.mock('../../src/models/Subscription', () => ({}));
jest.mock('../../src/models/Transaction', () => ({}));
jest.mock('../../src/models/UsageLog', () => ({}));
jest.mock('../../src/models/Report', () => ({}));
jest.mock('../../src/models/Review', () => ({}));
jest.mock('../../src/models/Notification', () => ({}));
jest.mock('../../src/models/PlatformSetting', () => ({}));

const User = require('../../src/models/User');
const { getUsers, createUser, updateUser } = require('../../src/controllers/adminController');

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

describe('adminController user query & mutation hardening', () => {
  beforeEach(() => jest.clearAllMocks());

  test('getUsers escapes regex metacharacters and clamps pagination', async () => {
    const res = mockRes();
    getUsers({ query: { search: 'user+(test)[1]', page: '0', limit: '9999' } }, res, jest.fn());
    await res.done;
    expect(res.statusCode).toBe(200);
    expect(res.body.currentPage).toBe(1);
    expect(mockUserChain.limit).toHaveBeenCalledWith(100);
    expect(User.countDocuments.mock.calls[0][0].$or[0].name.$regex).toBe('user\\+\\(test\\)\\[1\\]');
  });

  test('createUser rejects non-string email, short password, and invalid roles', async () => {
    const res1 = mockRes();
    createUser({ body: { name: 'A', email: { $ne: '' }, password: 'secret123' } }, res1, jest.fn());
    await res1.done;
    expect(res1.statusCode).toBe(400);

    const res2 = mockRes();
    createUser({ body: { name: 'A', email: 'a@b.com', password: '123' } }, res2, jest.fn());
    await res2.done;
    expect(res2.statusCode).toBe(400);

    const res3 = mockRes();
    createUser({ body: { name: 'A', email: 'a@b.com', password: 'secret123', role: 'superroot' } }, res3, jest.fn());
    await res3.done;
    expect(res3.statusCode).toBe(400);
  });

  test('updateUser rejects invalid status values', async () => {
    User.findById.mockResolvedValue({ _id: 'u1', save: jest.fn() });
    const res = mockRes();
    updateUser({ params: { id: 'u1' }, body: { status: 'deleted_forever' } }, res, jest.fn());
    await res.done;
    expect(res.statusCode).toBe(400);
  });
});
