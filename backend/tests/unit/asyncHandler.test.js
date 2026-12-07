const asyncHandler = require('../../src/utils/asyncHandler');

describe('asyncHandler utility', () => {
  test('returns a Promise and forwards rejected errors to next', async () => {
    const boom = new Error('boom');
    const next = jest.fn();
    const handler = asyncHandler(async () => {
      throw boom;
    });

    await handler({}, {}, next);
    expect(next).toHaveBeenCalledWith(boom);
  });

  test('resolves normally without invoking next when handler succeeds', async () => {
    const next = jest.fn();
    const handler = asyncHandler(async (_req, res) => {
      res.ok = true;
    });
    const res = { ok: false };

    await handler({}, res, next);
    expect(res.ok).toBe(true);
    expect(next).not.toHaveBeenCalled();
  });
});
