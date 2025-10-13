// Redis cache implementation
// Falls back to memory cache if Redis is not available

class MemoryCache {
  constructor() {
    this.cache = new Map();
    this.ttl = new Map();
  }

  async get(key) {
    const ttl = this.ttl.get(key);
    if (ttl && Date.now() > ttl) {
      this.cache.delete(key);
      this.ttl.delete(key);
      return null;
    }
    return this.cache.get(key) || null;
  }

  async set(key, value, ttlSeconds = 3600) {
    this.cache.set(key, value);
    this.ttl.set(key, Date.now() + ttlSeconds * 1000);
  }

  async del(key) {
    this.cache.delete(key);
    this.ttl.delete(key);
  }

  async flush() {
    this.cache.clear();
    this.ttl.clear();
  }
}

class CacheManager {
  constructor() {
    this.cache = new MemoryCache();
    this.redis = null;
    this.isRedisAvailable = false;

    this.initializeRedis();
  }

  async initializeRedis() {
    try {
      // Try to import Redis (only if available)
      const Redis = require('redis');
      this.redis = Redis.createClient({
        url: process.env.REDIS_URL || 'redis://localhost:6379',
      });

      this.redis.on('error', (err) => {
        console.log('Redis Client Error:', err);
        this.isRedisAvailable = false;
      });

      this.redis.on('connect', () => {
        console.log('Redis connected');
        this.isRedisAvailable = true;
      });

      await this.redis.connect();
    } catch (error) {
      console.log('Redis not available, using memory cache:', error.message);
      this.isRedisAvailable = false;
    }
  }

  async get(key) {
    if (this.isRedisAvailable && this.redis) {
      try {
        const value = await this.redis.get(key);
        return value ? JSON.parse(value) : null;
      } catch (error) {
        console.error('Redis get error:', error);
        return await this.cache.get(key);
      }
    }
    return await this.cache.get(key);
  }

  async set(key, value, ttlSeconds = 3600) {
    const serializedValue = JSON.stringify(value);

    if (this.isRedisAvailable && this.redis) {
      try {
        await this.redis.setEx(key, ttlSeconds, serializedValue);
        return;
      } catch (error) {
        console.error('Redis set error:', error);
      }
    }

    await this.cache.set(key, value, ttlSeconds);
  }

  async del(key) {
    if (this.isRedisAvailable && this.redis) {
      try {
        await this.redis.del(key);
        return;
      } catch (error) {
        console.error('Redis del error:', error);
      }
    }

    await this.cache.del(key);
  }

  async flush() {
    if (this.isRedisAvailable && this.redis) {
      try {
        await this.redis.flushAll();
        return;
      } catch (error) {
        console.error('Redis flush error:', error);
      }
    }

    await this.cache.flush();
  }

  // Cache key generators
  static userKey(userId) {
    return `user:${userId}`;
  }

  static linksKey(userId) {
    return `links:${userId}`;
  }

  static analyticsKey(handle, filter) {
    return `analytics:${handle}:${filter}`;
  }

  static qrKey(linkId) {
    return `qr:${linkId}`;
  }
}

// Singleton instance
const cacheManager = new CacheManager();

export default cacheManager;
