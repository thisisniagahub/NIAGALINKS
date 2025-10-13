import rateLimit from 'express-rate-limit';

// Memory store for rate limiting (in production, use Redis)
const createMemoryStore = () => {
  const store = new Map();

  return {
    get: (key) => {
      const item = store.get(key);
      if (!item) return null;

      // Check if expired
      if (Date.now() > item.expires) {
        store.delete(key);
        return null;
      }

      return item;
    },
    set: (key, value, ttl) => {
      store.set(key, {
        ...value,
        expires: Date.now() + ttl,
      });
    },
    delete: (key) => store.delete(key),
    clear: () => store.clear(),
  };
};

const memoryStore = createMemoryStore();

// Custom store for rate limiting
const customStore = {
  get: (key, cb) => {
    try {
      const item = memoryStore.get(key);
      cb(null, item);
    } catch (err) {
      cb(err);
    }
  },
  set: (key, value, ttl, cb) => {
    try {
      memoryStore.set(key, value, ttl);
      cb(null);
    } catch (err) {
      cb(err);
    }
  },
  delete: (key, cb) => {
    try {
      memoryStore.delete(key);
      cb(null);
    } catch (err) {
      cb(err);
    }
  },
};

// General rate limiter
export const generalLimiter = rateLimit({
  store: customStore,
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    error: 'Too many requests',
    message: 'Too many requests from this IP, please try again later.',
    retryAfter: Math.round((15 * 60 * 1000) / 1000), // seconds
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Strict rate limiter for auth endpoints
export const authLimiter = rateLimit({
  store: customStore,
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: {
    error: 'Too many authentication attempts',
    message:
      'Too many authentication attempts from this IP, please try again later.',
    retryAfter: Math.round((15 * 60 * 1000) / 1000),
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// AI endpoints rate limiter
export const aiLimiter = rateLimit({
  store: customStore,
  windowMs: 60 * 1000, // 1 minute
  max: 10, // limit each IP to 10 AI requests per minute
  message: {
    error: 'AI rate limit exceeded',
    message: 'Too many AI requests, please wait a moment before trying again.',
    retryAfter: Math.round((60 * 1000) / 1000),
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// QR generation rate limiter
export const qrLimiter = rateLimit({
  store: customStore,
  windowMs: 60 * 1000, // 1 minute
  max: 20, // limit each IP to 20 QR generations per minute
  message: {
    error: 'QR generation rate limit exceeded',
    message: 'Too many QR code generation requests, please wait a moment.',
    retryAfter: Math.round((60 * 1000) / 1000),
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Analytics rate limiter
export const analyticsLimiter = rateLimit({
  store: customStore,
  windowMs: 60 * 1000, // 1 minute
  max: 30, // limit each IP to 30 analytics requests per minute
  message: {
    error: 'Analytics rate limit exceeded',
    message: 'Too many analytics requests, please wait a moment.',
    retryAfter: Math.round((60 * 1000) / 1000),
  },
  standardHeaders: true,
  legacyHeaders: false,
});
