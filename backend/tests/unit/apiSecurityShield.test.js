const { ApiSecurityShield } = require('../../services/apiSecurityShield');

describe('ApiSecurityShield payload inspection', () => {
  const shield = new ApiSecurityShield();

  test('detects XSS, SQLi, NoSQL injection, and SSRF patterns', () => {
    expect(shield.inspectPayload('<script>alert(1)</script>').clean).toBe(false);
    expect(shield.inspectPayload("admin' OR 1=1 --").threats).toContain('SQL_INJECTION');
    expect(shield.inspectPayload({ email: { $ne: null } }).threats).toContain('NOSQL_INJECTION');
    expect(shield.inspectPayload('http://169.254.169.254/latest/meta-data').threats).toContain('SSRF_ATTEMPT');
  });

  test('passes benign JSON payloads', () => {
    expect(shield.inspectPayload({ query: 'weather forecast', city: 'Bengaluru' })).toEqual({
      clean: true,
      threats: []
    });
  });
});
