jest.mock('../../src/models/Subscription', () => ({
  find: jest.fn(),
  findOne: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
}));
jest.mock('../../src/models/Plan', () => ({ findById: jest.fn() }));
jest.mock('../../src/models/API', () => ({ findById: jest.fn(), findByIdAndUpdate: jest.fn(), findOneAndUpdate: jest.fn() }));
jest.mock('../../src/models/Transaction', () => ({ find: jest.fn(), create: jest.fn() }));
jest.mock('../../src/models/Invoice', () => ({ find: jest.fn(), findById: jest.fn(), create: jest.fn() }));
jest.mock('../../src/models/Notification', () => ({ create: jest.fn() }));

const Subscription = require('../../src/models/Subscription');
const API = require('../../src/models/API');
const { subscribe, cancelSubscription } = require('../../src/controllers/subscriptionController');
const { getInvoiceDetails } = require('../../src/controllers/billingController');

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

describe('subscriptionController & billingController guards', () => {
  beforeEach(() => jest.clearAllMocks());

  test('subscribe rejects invalid ObjectId format before DB lookup', async () => {
    const res = mockRes();
    subscribe({ user: { _id: 'u1' }, body: { apiId: 'bad', planId: 'bad' } }, res, jest.fn());
    await res.done;
    expect(res.statusCode).toBe(400);
    expect(API.findById).not.toHaveBeenCalled();
  });

  test('cancelSubscription rejects double-cancellation so subscribersCount cannot go negative', async () => {
    Subscription.findById.mockResolvedValue({
      _id: '507f1f77bcf86cd799439011',
      user: 'u1',
      api: '507f1f77bcf86cd799439012',
      status: 'cancelled',
    });
    const res = mockRes();
    cancelSubscription({ user: { _id: 'u1' }, params: { id: '507f1f77bcf86cd799439011' } }, res, jest.fn());
    await res.done;
    expect(res.statusCode).toBe(400);
    expect(API.findOneAndUpdate).not.toHaveBeenCalled();
  });

  test('getInvoiceDetails rejects malformed invoice IDs', async () => {
    const res = mockRes();
    getInvoiceDetails({ user: { _id: 'u1', role: 'consumer' }, params: { id: 'invalid-id' } }, res, jest.fn());
    await res.done;
    expect(res.statusCode).toBe(400);
  });
});
