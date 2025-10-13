import cacheManager from '../cache/redis.js';
import logger from '../logger.js';

// Cache middleware for API routes
export const cacheMiddleware = (keyGenerator, ttlSeconds = 3600) => {
  return async (req, res, next) => {
    // Only cache GET requests
    if (req.method !== 'GET') {
      return next();
    }

    try {
      const cacheKey = keyGenerator(req);
      const cachedData = await cacheManager.get(cacheKey);

      if (cachedData) {
        logger.info({
          message: 'Cache hit',
          key: cacheKey,
          url: req.url,
        });

        return res.status(200).json({
          success: true,
          data: cachedData,
          cached: true,
          timestamp: new Date().toISOString(),
        });
      }

      // Store original res.json
      const originalJson = res.json;

      // Override res.json to cache the response
      res.json = function (data) {
        // Only cache successful responses
        if (res.statusCode === 200 && data.success !== false) {
          cacheManager.set(cacheKey, data, ttlSeconds).catch((error) => {
            logger.error({
              message: 'Cache set error',
              error: error.message,
              key: cacheKey,
            });
          });
        }

        return originalJson.call(this, data);
      };

      next();
    } catch (error) {
      logger.error({
        message: 'Cache middleware error',
        error: error.message,
        url: req.url,
      });

      // Continue without caching if there's an error
      next();
    }
  };
};

// Specific cache key generators
export const userCacheKey = (req) => {
  const { userId } = req.query;
  return cacheManager.constructor.userKey(userId);
};

export const linksCacheKey = (req) => {
  const { userId } = req.query;
  return cacheManager.constructor.linksKey(userId);
};

export const analyticsCacheKey = (req) => {
  const { handle, filter } = req.query;
  return cacheManager.constructor.analyticsKey(handle, filter);
};

// Cache invalidation helpers
export const invalidateUserCache = async (userId) => {
  try {
    await cacheManager.del(cacheManager.constructor.userKey(userId));
    await cacheManager.del(cacheManager.constructor.linksKey(userId));

    logger.info({
      message: 'User cache invalidated',
      userId,
    });
  } catch (error) {
    logger.error({
      message: 'Cache invalidation error',
      error: error.message,
      userId,
    });
  }
};

export const invalidateLinksCache = async (userId) => {
  try {
    await cacheManager.del(cacheManager.constructor.linksKey(userId));

    logger.info({
      message: 'Links cache invalidated',
      userId,
    });
  } catch (error) {
    logger.error({
      message: 'Cache invalidation error',
      error: error.message,
      userId,
    });
  }
};

export const invalidateAnalyticsCache = async (handle) => {
  try {
    const filters = [
      'last_hour',
      'last_24_hours',
      'last_7_days',
      'last_30_days',
    ];

    for (const filter of filters) {
      await cacheManager.del(
        cacheManager.constructor.analyticsKey(handle, filter)
      );
    }

    logger.info({
      message: 'Analytics cache invalidated',
      handle,
    });
  } catch (error) {
    logger.error({
      message: 'Analytics cache invalidation error',
      error: error.message,
      handle,
    });
  }
};
