import serverAuth from '@/lib/serverAuth';
import { db } from '@/lib/db';
import { errorHandler, ValidationError } from '@/lib/utils/errorHandler';
import { linkSchema } from '@/lib/validators/schemas';
import { generalLimiter } from '@/lib/middleware/rateLimiter';
import cache, {
  cacheMiddleware,
  invalidateLinksCache,
  CACHE_KEYS,
} from '@/lib/middleware/cache';
import logger from '@/lib/logger';

// Apply rate limiting
export const config = {
  api: {
    bodyParser: {
      sizeLimit: '1mb',
    },
  },
};

// Apply rate limiter
const rateLimitMiddleware = generalLimiter;

export default async function handler(req, res) {
  // Apply rate limiting
  await new Promise((resolve, reject) => {
    rateLimitMiddleware(req, res, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });

  if (req.method !== 'POST' && req.method !== 'GET' && req.method !== 'PUT') {
    return res.status(405).json({
      success: false,
      error: 'Method not allowed',
      message: `${req.method} method not allowed for this endpoint`,
    });
  }

  try {
    if (req.method === 'POST') {
      // Validate request body
      const { error, value } = linkSchema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true,
      });

      if (error) {
        throw new ValidationError(
          'Invalid link data',
          error.details.map((detail) => detail.message)
        );
      }

      const { currentUser } = await serverAuth(req, res);

      if (!currentUser) {
        return res.status(401).json({
          success: false,
          error: 'Authentication required',
          message: 'You must be logged in to create links',
        });
      }

      const { title, url, order, isSocial } = value;

      // Check if user already has too many links (optional limit)
      const linkCount = await db.link.count({
        where: { userId: currentUser.id, archived: false },
      });

      if (linkCount >= 50) {
        // Reasonable limit
        return res.status(400).json({
          success: false,
          error: 'Link limit exceeded',
          message: 'You can only have up to 50 active links',
        });
      }

      const link = await db.link.create({
        data: {
          title,
          url,
          order: order || linkCount, // Use provided order or current count
          userId: currentUser.id,
          isSocial: isSocial || false,
        },
      });

      // Invalidate related caches
      await invalidateLinksCache(currentUser.id);

      logger.info({
        message: 'Link created successfully',
        linkId: link.id,
        userId: currentUser.id,
        title: link.title,
      });

      return res.status(201).json({
        success: true,
        data: link,
        message: 'Link created successfully',
      });
    }

    if (req.method === 'GET') {
      const { userId } = req.query;

      if (!userId || typeof userId !== 'string') {
        return res.status(400).json({
          success: false,
          error: 'Invalid request',
          message: 'userId parameter is required',
        });
      }

      // Apply enhanced caching middleware with custom key
      const cacheKey = `${CACHE_KEYS.LINKS}:${userId}`;
      await new Promise((resolve, reject) => {
        cacheMiddleware(cacheKey, 300)(req, res, (err) => {
          if (err) reject(err);
          else resolve();
        });
      });

      const links = await db.link.findMany({
        where: {
          userId,
          archived: false, // Only get non-archived links
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              handle: true,
              image: true,
            },
          },
        },
        orderBy: {
          order: 'asc',
        },
      });

      logger.info({
        message: 'Links retrieved successfully',
        userId,
        count: links.length,
      });

      return res.status(200).json({
        success: true,
        data: links,
        count: links.length,
      });
    }

    if (req.method === 'PUT') {
      const { links } = req.body;

      if (!Array.isArray(links)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid request',
          message: 'links must be an array',
        });
      }

      if (links.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Invalid request',
          message: 'links array cannot be empty',
        });
      }

      // Validate each link has required fields
      for (const link of links) {
        if (!link.id || typeof link.id !== 'string') {
          return res.status(400).json({
            success: false,
            error: 'Invalid link data',
            message: 'Each link must have a valid id',
          });
        }
      }

      const { currentUser } = await serverAuth(req, res);

      if (!currentUser) {
        return res.status(401).json({
          success: false,
          error: 'Authentication required',
          message: 'You must be logged in to update links',
        });
      }

      // Verify all links belong to current user
      const linkIds = links.map((link) => link.id);
      const existingLinks = await db.link.findMany({
        where: {
          id: { in: linkIds },
          userId: currentUser.id,
        },
        select: { id: true },
      });

      if (existingLinks.length !== links.length) {
        return res.status(403).json({
          success: false,
          error: 'Unauthorized',
          message: 'Some links do not belong to you',
        });
      }

      await Promise.all(
        links.map(({ id }, index) =>
          db.link.update({
            where: { id },
            data: { order: index },
          })
        )
      );

      // Invalidate related caches
      await invalidateLinksCache(currentUser.id);

      logger.info({
        message: 'Link order updated successfully',
        userId: currentUser.id,
        linkCount: links.length,
      });

      return res.status(200).json({
        success: true,
        message: 'Link order updated successfully',
      });
    }
  } catch (error) {
    logger.error({
      message: 'Links API error',
      error: error.message,
      stack: error.stack,
      method: req.method,
      url: req.url,
    });

    return errorHandler(error, req, res);
  }
}
