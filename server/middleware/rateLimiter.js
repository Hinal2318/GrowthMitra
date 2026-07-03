const rateLimit = require('express-rate-limit');

// Limit AI routes to 20 requests per 15 minutes per IP
const aiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: 'Too many AI requests. You can make 20 requests per 15 minutes. Please try again later.',
  },
  handler: (req, res, _next, options) => {
    res.status(429).json(options.message);
  },
});

// General API limiter — 100 req per 15 min
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests. Please slow down.' },
});

module.exports = { aiRateLimiter, generalLimiter };
