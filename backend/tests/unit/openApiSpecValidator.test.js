const { OpenApiSpecValidator } = require('../../services/openApiSpecValidator');

describe('OpenApiSpecValidator semantic checks', () => {
  const validator = new OpenApiSpecValidator();

  test('rejects specs missing openapi 3.x version, info, or paths', () => {
    const res = validator.validateSpec({ openapi: '2.0', info: {}, paths: {} });
    expect(res.valid).toBe(false);
    expect(res.errors.length).toBeGreaterThanOrEqual(3);
  });

  test('accepts valid OpenAPI 3.0.3 spec and warns on missing responses', () => {
    const res = validator.validateSpec({
      openapi: '3.0.3',
      info: { title: 'Payments API', version: '1.0.0' },
      paths: { '/v1/charges': { post: {} } }
    });
    expect(res.valid).toBe(true);
    expect(res.warnings).toContain("Operation POST /v1/charges is missing 'responses'");
  });
});
