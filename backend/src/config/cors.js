const getAllowedOrigins = (envValue = process.env.CORS_ORIGINS) => {
  if (!envValue || !envValue.trim()) {
    return ['http://localhost:5173', 'http://127.0.0.1:5173'];
  }
  return envValue.split(',').map((o) => o.trim()).filter(Boolean);
};

const buildCorsOptions = (envValue = process.env.CORS_ORIGINS) => {
  const allowed = getAllowedOrigins(envValue);
  return {
    origin: (origin, callback) => {
      if (!origin || allowed.includes('*') || allowed.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS policy`));
    },
    credentials: true
  };
};

module.exports = { getAllowedOrigins, buildCorsOptions };
