import rateLimit from 'express-rate-limit';

// Default options that can be shared
const defaultOptions = {
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => {
    // Skip rate limiting in development
    return process.env.NODE_ENV === 'development';
  },
};

// General rate limiter for API routes - reduced for better security
export const generalLimiter = rateLimit({
  ...defaultOptions,
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: {
    success: false,
    error: 'Too many requests',
    message: 'Please try again later',
  },
});

// Auth rate limiter - stricter with different limits based on type of auth request
export const authLimiter = rateLimit({
  ...defaultOptions,
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 auth requests per windowMs
  skipSuccessfulRequests: true,
  message: {
    success: false,
    error: 'Too many authentication attempts',
    message: 'Please try again after 15 minutes',
  },
});

// Very strict rate limiter for sensitive operations
export const strictLimiter = rateLimit({
  ...defaultOptions,
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 3, // Limit each IP to 3 requests per hour
  skipSuccessfulRequests: false,
  message: {
    success: false,
    error: 'Rate limit exceeded',
    message: 'Please try again after 1 hour',
  },
});

// Create operation limiter
export const createLimiter = rateLimit({
  ...defaultOptions,
  windowMs: 60 * 1000, // 1 minute
  max: 10, // Limit each IP to 10 create operations per minute
  message: {
    success: false,
    error: 'Too many create operations',
    message: 'Please slow down and try again',
  },
});

// AI rate limiter for AI endpoints - reduced due to high computational cost
export const aiLimiter = rateLimit({
  ...defaultOptions,
  windowMs: 60 * 1000, // 1 minute
  max: 5, // Limit each IP to 5 AI requests per minute
  message: {
    success: false,
    error: 'Too many AI requests',
    message: 'Please wait before making more AI requests',
  },
});

// Rate limiter for link clicks (to prevent click spamming)
export const clickLimiter = rateLimit({
  ...defaultOptions,
  windowMs: 60 * 1000, // 1 minute
  max: 30, // Limit to 30 clicks per minute per IP
  message: {
    success: false,
    error: 'Too many click requests',
    message: 'Please slow down with clicking links',
  },
});

// Rate limiter with custom key generator for more sophisticated rate limiting
export const customKeyLimiter = (
  maxRequests = 100,
  windowMs = 15 * 60 * 1000
) => {
  return rateLimit({
    ...defaultOptions,
    windowMs,
    max: maxRequests,
    keyGenerator: (req) => {
      // Use IP address but also consider user agent for more granular control
      const userAgent = req.headers['user-agent'] || '';
      return `${req.ip}-${userAgent.substring(0, 20)}`; // Limit user agent length
    },
    message: {
      success: false,
      error: 'Too many requests',
      message: 'Please try again later',
    },
  });
};

// Rate limiter for analytics endpoints
export const analyticsLimiter = rateLimit({
  ...defaultOptions,
  windowMs: 60 * 1000, // 1 minute
  max: 60, // Reasonable limit for analytics data
  message: {
    success: false,
    error: 'Too many analytics requests',
    message: 'Please slow down your analytics requests',
  },
});

// Rate limiter for user profile updates
export const profileUpdateLimiter = rateLimit({
  ...defaultOptions,
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 5, // Only 5 profile updates per 5 minutes
  message: {
    success: false,
    error: 'Too many profile update requests',
    message: 'Please wait before updating your profile again',
  },
});

// Export all limiters
const rateLimiters = {
  generalLimiter,
  authLimiter,
  strictLimiter,
  createLimiter,
  aiLimiter,
  clickLimiter,
  customKeyLimiter,
  analyticsLimiter,
  profileUpdateLimiter,
};

export default rateLimiters;
