const errorHandler = (err, req, res, next) => {
  const safeErr = err && typeof err === 'object' ? err : { message: String(err || 'Internal Server Error') };

  if (process.env.NODE_ENV !== 'test') {
    console.error('[Error]', safeErr);
  }

  // Mongoose bad ObjectId
  if (safeErr.name === 'CastError') {
    const message = `Resource not found with id of ${safeErr.value}`;
    return res.status(404).json({ success: false, message });
  }

  // Mongoose duplicate key
  if (safeErr.code === 11000) {
    const keys = safeErr.keyValue && typeof safeErr.keyValue === 'object' ? Object.keys(safeErr.keyValue) : [];
    const field = keys[0] || 'field';
    const message = `Duplicate value entered for '${field}'. Please use another value.`;
    return res.status(400).json({ success: false, message });
  }

  // Mongoose validation error
  if (safeErr.name === 'ValidationError') {
    const errors = safeErr.errors && typeof safeErr.errors === 'object' ? Object.values(safeErr.errors) : [];
    const message = errors.map((val) => val && val.message).filter(Boolean).join(', ') || 'Validation failed';
    return res.status(400).json({ success: false, message });
  }

  // JWT errors
  if (safeErr.name === 'JsonWebTokenError') {
    return res.status(401).json({ success: false, message: 'Invalid token' });
  }

  if (safeErr.name === 'TokenExpiredError') {
    return res.status(401).json({ success: false, message: 'Token expired' });
  }

  const rawCode = Number(safeErr.statusCode);
  const statusCode = Number.isInteger(rawCode) && rawCode >= 400 && rawCode <= 599 ? rawCode : 500;
  const message =
    statusCode >= 500 && process.env.NODE_ENV === 'production'
      ? 'Internal Server Error'
      : safeErr.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = errorHandler;
