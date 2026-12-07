jest.mock('../../src/models/Review', () => ({
  find: jest.fn(),
  findOne: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
}));
jest.mock('../../src/models/API', () => ({
  findById: jest.fn(),
  findByIdAndUpdate: jest.fn(),
}));

const API = require('../../src/models/API');
const Review = require('../../src/models/Review');
const { createReview, updateReview } = require('../../src/controllers/reviewController');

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

describe('reviewController validation and rating bounds', () => {
  beforeEach(() => jest.clearAllMocks());

  test('rejects ratings outside 1..5 or non-integers', async () => {
    const res1 = mockRes();
    createReview(
      { user: { _id: 'u1' }, body: { apiId: '507f1f77bcf86cd799439011', rating: 6, title: 'Great', comment: 'Good' } },
      res1,
      jest.fn()
    );
    await res1.done;
    expect(res1.statusCode).toBe(400);

    const res2 = mockRes();
    createReview(
      { user: { _id: 'u1' }, body: { apiId: '507f1f77bcf86cd799439011', rating: 4.5, title: 'Great', comment: 'Good' } },
      res2,
      jest.fn()
    );
    await res2.done;
    expect(res2.statusCode).toBe(400);
  });

  test('rejects whitespace-only title or comment and missing API', async () => {
    const res1 = mockRes();
    createReview(
      { user: { _id: 'u1' }, body: { apiId: '507f1f77bcf86cd799439011', rating: 5, title: '   ', comment: 'Valid' } },
      res1,
      jest.fn()
    );
    await res1.done;
    expect(res1.statusCode).toBe(400);

    API.findById.mockResolvedValue(null);
    const res2 = mockRes();
    createReview(
      { user: { _id: 'u1' }, body: { apiId: '507f1f77bcf86cd799439011', rating: 5, title: 'Solid', comment: 'Works well' } },
      res2,
      jest.fn()
    );
    await res2.done;
    expect(res2.statusCode).toBe(404);
  });

  test('updateReview rejects out-of-range rating and trims valid updates', async () => {
    const doc = { _id: '507f1f77bcf86cd799439012', user: 'u1', api: '507f1f77bcf86cd799439011', rating: 4, save: jest.fn() };
    Review.findById.mockResolvedValue(doc);
    Review.find.mockResolvedValue([{ rating: 5 }]);

    const resBad = mockRes();
    updateReview({ user: { _id: 'u1' }, params: { id: '507f1f77bcf86cd799439012' }, body: { rating: 0 } }, resBad, jest.fn());
    await resBad.done;
    expect(resBad.statusCode).toBe(400);

    const resOk = mockRes();
    updateReview(
      { user: { _id: 'u1' }, params: { id: '507f1f77bcf86cd799439012' }, body: { rating: 5, title: '  Updated  ' } },
      resOk,
      jest.fn()
    );
    await resOk.done;
    expect(resOk.statusCode).toBe(200);
    expect(doc.title).toBe('Updated');
  });
});
