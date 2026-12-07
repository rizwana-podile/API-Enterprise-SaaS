const { getAllowedOrigins, buildCorsOptions } = require('../../src/config/cors');

describe('NexusAPI CORS allowlist configuration', () => {
  test('allows configured origins and rejects unlisted origins', () => {
    expect(getAllowedOrigins('https://api.example.com, https://portal.example.com')).toEqual([
      'https://api.example.com',
      'https://portal.example.com'
    ]);

    const opts = buildCorsOptions('https://portal.example.com');
    opts.origin('https://portal.example.com', (err, ok) => {
      expect(err).toBeNull();
      expect(ok).toBe(true);
    });
    opts.origin('https://malicious.example.com', (err) => {
      expect(err).toBeInstanceOf(Error);
    });
  });
});
