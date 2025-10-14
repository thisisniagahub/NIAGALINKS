/**
 * Enhanced in-memory cache middleware with better performance and flexibility
 * In production, you should use Redis or similar for distributed caching
 */

const cache = new Map();
const TTL_DEFAULT = 300; // 5 minutes default TTL
const MAX_CACHE_SIZE = 1000; // Maximum number of cached items

/**
 * Cache middleware generator
 * @param {string} keyPrefix - Prefix for cache keys
 * @param {number} ttl - Time to live in seconds
 * @param {function} cacheCondition - Optional function to determine if a request should be cached
 */
export const cacheMiddleware = (
  keyPrefix,
  ttl = TTL_DEFAULT,
  cacheCondition
) => {
  return (req, res, next) => {
    // Skip caching in development unless explicitly enabled
    if (
      process.env.NODE_ENV === 'development' &&
      !process.env.ENABLE_CACHE_IN_DEV
    ) {
      return next();
    }

    // Only cache GET requests
    if (req.method !== 'GET') {
      return next();
    }

    // Check custom cache condition if provided
    if (cacheCondition && typeof cacheCondition === 'function') {
      if (!cacheCondition(req)) {
        return next();
      }
    }

    // Build cache key from request (considering query parameters and headers that affect response)
    const cacheKey = `${keyPrefix}:${req.url}`;

    // Check if we have cached data
    const cachedData = cache.get(cacheKey);

    if (cachedData && cachedData.expiry > Date.now()) {
      // Return cached response
      console.log(`Cache hit for key: ${cacheKey}`);
      return res.status(200).json(cachedData.data);
    }

    console.log(`Cache miss for key: ${cacheKey}`);

    // Store the original res.json function
    const originalJson = res.json.bind(res);

    // Override res.json to cache the response
    res.json = function (data) {
      // Only cache successful responses
      if (res.statusCode === 200) {
        // Implement LRU eviction if cache size exceeds limit
        if (cache.size >= MAX_CACHE_SIZE) {
          // Remove the oldest entry (the first one in the Map)
          const firstKey = cache.keys().next().value;
          if (firstKey) {
            cache.delete(firstKey);
          }
        }

        cache.set(cacheKey, {
          data: data,
          expiry: Date.now() + ttl * 1000,
          timestamp: Date.now(), // Add timestamp for debugging
        });
      }

      // Call original json function
      return originalJson(data);
    };

    next();
  };
};

/**
 * Clear cache for a specific key pattern
 * @param {string} pattern - Pattern to match cache keys
 * @param {boolean} exactMatch - Whether to do exact match instead of partial match
 */
export const invalidateCache = (pattern, exactMatch = false) => {
  const keysToDelete = [];

  for (const key of cache.keys()) {
    if (exactMatch ? key === pattern : key.includes(pattern)) {
      keysToDelete.push(key);
    }
  }

  keysToDelete.forEach((key) => cache.delete(key));

  return keysToDelete.length;
};

/**
 * Clear cache based on regex pattern
 * @param {RegExp} pattern - Regular expression to match cache keys
 */
export const invalidateCacheByRegex = (pattern) => {
  const keysToDelete = [];

  for (const key of cache.keys()) {
    if (pattern.test(key)) {
      keysToDelete.push(key);
    }
  }

  keysToDelete.forEach((key) => cache.delete(key));

  return keysToDelete.length;
};

/**
 * Clear all cache
 */
export const clearCache = () => {
  const size = cache.size;
  cache.clear();
  return size;
};

/**
 * Get cache statistics
 */
export const getCacheStats = () => {
  let totalSize = 0;
  let expiredCount = 0;
  const now = Date.now();

  for (const [key, value] of cache.entries()) {
    if (value.expiry < now) {
      expiredCount++;
    }
    totalSize += JSON.stringify(value).length;
  }

  return {
    entries: cache.size,
    expiredEntries: expiredCount,
    approximateSizeBytes: totalSize,
    hitCount: global.cacheHitCount || 0,
    missCount: global.cacheMissCount || 0,
  };
};

/**
 * Predefined cache keys for different resources
 */
export const CACHE_KEYS = {
  LINKS: 'links',
  USER: 'user',
  PROFILE: 'profile',
  ANALYTICS: 'analytics',
  CLICK_EVENTS: 'clicks',
  PAGE_VIEWS: 'views',
};

// Enhanced invalidation helpers
export const invalidateLinksCache = (userId) => {
  return invalidateCache(`${CACHE_KEYS.LINKS}:${userId}`);
};

export const invalidateUserCache = (userId) => {
  return invalidateCache(`${CACHE_KEYS.USER}:${userId}`);
};

export const invalidateProfileCache = (handle) => {
  return invalidateCache(`${CACHE_KEYS.PROFILE}:${handle}`);
};

export const invalidateClickEventsCache = (linkId) => {
  return invalidateCache(`${CACHE_KEYS.CLICK_EVENTS}:${linkId}`);
};

export const invalidatePageViewsCache = (handle) => {
  return invalidateCache(`${CACHE_KEYS.PAGE_VIEWS}:${handle}`);
};

// Invalidate multiple related caches
export const invalidateUserRelatedCaches = (userId, handle) => {
  let invalidatedCount = 0;
  invalidatedCount += invalidateLinksCache(userId);
  invalidatedCount += invalidateUserCache(userId);
  if (handle) {
    invalidatedCount += invalidateProfileCache(handle);
    invalidatedCount += invalidatePageViewsCache(handle);
  }
  return invalidatedCount;
};

// Cleanup expired entries periodically
setInterval(() => {
  const now = Date.now();
  const expiredKeys = [];

  for (const [key, value] of cache.entries()) {
    if (value.expiry < now) {
      expiredKeys.push(key);
    }
  }

  expiredKeys.forEach((key) => cache.delete(key));
}, 60000); // Run every minute

export default {
  cacheMiddleware,
  invalidateCache,
  clearCache,
  getCacheStats,
  invalidateLinksCache,
  invalidateUserCache,
  invalidateProfileCache,
};
