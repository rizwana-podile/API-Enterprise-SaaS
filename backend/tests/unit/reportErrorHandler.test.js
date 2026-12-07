jest.mock('../../src/models/Report', () => ({ create: jest.fn() }));
jest.mock('../../src/models/API', () => ({ findById: jest.fn() }));

const API = require('../../src/models/API');
const Report = require('../../src/models/Report');
const { submitReport } = require('../../src/controllers/reportController');
const errorHandler = require('../../src/middleware/errorHandler');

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

describe('reportController & errorHandler', () => {
  beforeEach(() => jest.clearAllMocks());

  test('submitReport validates ObjectId, details length, and API existence', async () => {
    const res1 = mockRes();
    submitReport({ user: { _id: 'u1' }, body: { apiId: 'bad', reason: 'spam', details: '0123456789' } }, res1, jest.fn());
    await res1.done;
    expect(res1.statusCode).toBe(400);

    const res2 = mockRes();
    submitReport(
      { user: { _id: 'u1' }, body: { apiId: '507f1f77bcf86cd799439011', reason: 'spam', details: 'short' } },
      res2,
      jest.fn()
    );
    await res2.done;
    expect(res2.statusCode).toBe(400);

    API.findById.mockResolvedValue(null);
    const res3 = mockRes();
    submitReport(
      { user: { _id: 'u1' }, body: { apiId: '507f1f77bcf86cd799439011', reason: 'spam', details: 'Detailed issue report here' } },
      res3,
      jest.fn()
    );
    await res3.done;
    expect(res3.statusCode).toBe(404);
    expect(Report.create).not.toHaveBeenCalled();
  });

  test('errorHandler handles missing keyValue/errors safely and redacts 500s in production', () => {
    const resDup = mockRes();
    errorHandler({ code: 11000 }, {}, resDup, jest.fn());
    expect(resDup.statusCode).toBe(400);
    expect(resDup.body.message).toContain('field');

    const prevEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'production';
    const resProd = mockRes();
    errorHandler({ message: 'ECONNREFUSED secret-db:27017', statusCode: 500 }, {}, resProd, jest.fn());
    process.env.NODE_ENV = prevEnv;
    expect(resProd.statusCode).toBe(500);
    expect(resProd.body.message).toBe('Internal Server Error');
  });
});
