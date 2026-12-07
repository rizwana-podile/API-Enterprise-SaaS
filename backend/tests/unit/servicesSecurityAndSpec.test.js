const { OpenApiSpecValidator } = require('../../services/openApiSpecValidator');
const { ApiSecurityShield } = require('../../services/apiSecurityShield');

describe('OpenApiSpecValidator and ApiSecurityShield', () => {
  test('OpenApiSpecValidator rejects invalid specs and validates well-formed OpenAPI 3.0 specs', () => {
    const validator = new OpenApiSpecValidator();
    expect(validator.validateSpec([]).valid).toBe(false);
    expect(validator.validateSpec({ openapi: '1.0', info: {}, paths: {} }).valid).toBe(false);

    const ok = validator.validateSpec({
      openapi: '3.0.3',
      info: { title: 'Payments API', version: '1.0.0' },
      paths: {
        '/charges': {
          post: { responses: { 201: { description: 'Created' } } },
        },
      },
    });
    expect(ok).toEqual({ valid: true, errors: [], warnings: [] });
  });

  test('ApiSecurityShield detects XSS, NoSQLi, SQLi, SSRF, and path traversal', () => {
    const shield = new ApiSecurityShield();
    expect(shield.inspectPayload('{"name":"Alice"}')).toEqual({ clean: true, threats: [] });
    expect(shield.inspectPayload('<script>alert(1)</script>').threats).toContain('XSS_ATTACK');
    expect(shield.inspectPayload({ email: { $ne: '' } }).threats).toContain('NOSQL_INJECTION');
    expect(shield.inspectPayload("' OR 1=1 --").threats).toContain('SQL_INJECTION');
    expect(shield.inspectPayload('http://169.254.169.254/latest/meta-data').threats).toContain('SSRF_ATTEMPT');
    expect(shield.inspectPayload('../../etc/passwd').threats).toContain('PATH_TRAVERSAL');
  });
});
