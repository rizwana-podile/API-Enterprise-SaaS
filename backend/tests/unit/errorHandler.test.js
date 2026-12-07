const errorHandler = require('../../src/middleware/errorHandler');

function runErr(err) {
  const res = { statusCode: 200, body: null };
  res.status = (c) => { res.statusCode = c; return res; };
  res.json = (b) => { res.body = b; return res; };
  errorHandler(err, {}, res, () => {});
  return res;
}

describe('NexusAPI errorHandler', () => {
  test('handles E11000 safely even when keyValue is missing', () => {
    const res = runErr({ code: 11000, message: 'dup' });
    expect(res.statusCode).toBe(409);
    expect(res.body.message).toContain('Duplicate value');
  });

  test('returns 400 for malformed JSON SyntaxError and masks 500 in production', () => {
    const syntax = new SyntaxError('Unexpected token');
    syntax.status = 400;
    syntax.body = '{';
    expect(runErr(syntax).statusCode).toBe(400);

    const prev = process.env.NODE_ENV;
    process.env.NODE_ENV = 'production';
    const res = runErr(new Error('internal secret'));
    process.env.NODE_ENV = prev;
    expect(res.statusCode).toBe(500);
    expect(res.body.message).toBe('Internal Server Error');
  });
});
