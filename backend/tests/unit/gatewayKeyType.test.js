const { handleGatewayRequest } = require('../../src/controllers/gatewayController');

describe('Gateway API key type safety', () => {
  test('returns 401 instead of throwing TypeError when apiKey query param is an array', async () => {
    const res = { statusCode: 200, body: null };
    res.status = (c) => { res.statusCode = c; return res; };
    res.json = (b) => { res.body = b; return res; };

    await handleGatewayRequest(
      { params: { apiSlug: 'weather' }, headers: {}, query: { apiKey: ['a', 'b'] } },
      res,
      jest.fn()
    );
    expect(res.statusCode).toBe(401);
  });
});
