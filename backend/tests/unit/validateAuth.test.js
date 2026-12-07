const { validateRegister, validateLogin } = require('../../src/middleware/validateAuth');

function mockRes() {
  const res = { statusCode: 200, body: null };
  res.status = (c) => { res.statusCode = c; return res; };
  res.json = (b) => { res.body = b; return res; };
  return res;
}

describe('NexusAPI auth input validators', () => {
  test('rejects invalid email or short password on register and login', () => {
    const r1 = mockRes();
    validateRegister({ body: { name: 'Dev', email: 'bad-email', password: 'Password@1' } }, r1, jest.fn());
    expect(r1.statusCode).toBe(400);

    const r2 = mockRes();
    validateRegister({ body: { name: 'Dev', email: 'dev@nexus.io', password: '123' } }, r2, jest.fn());
    expect(r2.statusCode).toBe(400);

    const r3 = mockRes();
    validateLogin({ body: { email: 'bad', password: '' } }, r3, jest.fn());
    expect(r3.statusCode).toBe(400);
  });

  test('calls next() for valid payloads', () => {
    const next = jest.fn();
    validateRegister({ body: { name: 'Dev User', email: 'dev@nexus.io', password: 'Password@1' } }, mockRes(), next);
    expect(next).toHaveBeenCalledTimes(1);
  });
});
