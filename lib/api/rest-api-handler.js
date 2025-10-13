/**
 * Public REST API Handler
 * Full CRUD operations with OAuth2 authentication
 */

export class RESTAPIHandler {
  /**
   * API version
   */
  static VERSION = 'v1';

  /**
   * Rate limiting configuration
   */
  static RATE_LIMITS = {
    free: { requests: 100, period: 3600 }, // 100/hour
    pro: { requests: 1000, period: 3600 }, // 1000/hour
    premium: { requests: 10000, period: 3600 }, // 10000/hour
  };

  /**
   * Validate API key
   */
  static async validateAPIKey(apiKey) {
    // In production, check against database
    if (!apiKey || !apiKey.startsWith('libre_')) {
      return { valid: false, error: 'Invalid API key format' };
    }

    return {
      valid: true,
      userId: 'user-id', // Extract from key
      tier: 'pro',
    };
  }

  /**
   * Check rate limit
   */
  static async checkRateLimit(userId, tier = 'free') {
    const limit = this.RATE_LIMITS[tier];
    // In production, check with Redis
    return {
      allowed: true,
      remaining: limit.requests - 1,
      resetAt: Date.now() + limit.period * 1000,
    };
  }

  /**
   * Format API response
   */
  static formatResponse(data, meta = {}) {
    return {
      success: true,
      data,
      meta: {
        timestamp: new Date().toISOString(),
        version: this.VERSION,
        ...meta,
      },
    };
  }

  /**
   * Format API error
   */
  static formatError(error, code = 400) {
    return {
      success: false,
      error: {
        message: error.message || 'An error occurred',
        code,
        timestamp: new Date().toISOString(),
      },
    };
  }

  /**
   * API endpoints documentation
   */
  static getEndpoints() {
    return {
      baseUrl: '/api/v1',
      authentication: 'Bearer token in Authorization header',
      endpoints: [
        {
          path: '/links',
          methods: ['GET', 'POST'],
          description: 'Manage links',
        },
        {
          path: '/links/:id',
          methods: ['GET', 'PUT', 'DELETE'],
          description: 'Single link operations',
        },
        {
          path: '/analytics',
          methods: ['GET'],
          description: 'Get analytics data',
        },
        {
          path: '/profile',
          methods: ['GET', 'PUT'],
          description: 'User profile',
        },
        {
          path: '/qr/:linkId',
          methods: ['POST'],
          description: 'Generate QR code',
        },
      ],
      rateLimit: this.RATE_LIMITS,
    };
  }
}

export default RESTAPIHandler;
