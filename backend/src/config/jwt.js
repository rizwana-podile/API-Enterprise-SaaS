const DEV_FALLBACK_SECRET = 'nexusapi_dev_jwt_secret_change_me';

/**
 * Resolve the JWT signing secret.
 * In production, JWT_SECRET must be explicitly configured.
 */
function getJwtSecret() {
  const configured = typeof process.env.JWT_SECRET === 'string' ? process.env.JWT_SECRET.trim() : '';
  if (configured) {
    return configured;
  }

  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET environment variable must be configured in production');
  }

  return DEV_FALLBACK_SECRET;
}

function getJwtExpiresIn() {
  const configured = typeof process.env.JWT_EXPIRES_IN === 'string' ? process.env.JWT_EXPIRES_IN.trim() : '';
  return configured || '7d';
}

module.exports = {
  getJwtSecret,
  getJwtExpiresIn,
};
