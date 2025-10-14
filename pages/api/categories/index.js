import { db } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]';
import { categorySchema } from '@/lib/validators/schemas';
import { errorHandler, ValidationError } from '@/lib/utils/errorHandler';
import logger from '@/lib/logger';

/**
 * Categories API
 * Create and list categories
 */
export default async function handler(req, res) {
  try {
    const session = await getServerSession(req, res, authOptions);

    if (!session) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized',
      });
    }

    const userId = session.user.id;

    if (req.method === 'GET') {
      // Get all categories for user
      const categories = await db.category.findMany({
        where: { userId },
        orderBy: { order: 'asc' },
      });

      logger.info({
        message: 'Categories retrieved',
        userId,
        count: categories.length,
      });

      return res.status(200).json({
        success: true,
        data: categories,
        count: categories.length,
      });
    } else if (req.method === 'POST') {
      // Validate request body
      const { error, value } = categorySchema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true,
      });

      if (error) {
        throw new ValidationError(
          'Invalid category data',
          error.details.map((detail) => detail.message)
        );
      }

      const { name, icon, color, description, visibility, order } = value;

      // Create category in database
      const category = await db.category.create({
        data: {
          name,
          icon: icon || '📁',
          color: color || '#3B82F6',
          description,
          visibility: visibility || 'public',
          order: order || 0,
          userId,
        },
      });

      logger.info({
        message: 'Category created',
        categoryId: category.id,
        userId,
        name: category.name,
      });

      return res.status(201).json({
        success: true,
        message: 'Category created',
        data: category,
      });
    } else {
      return res.status(405).json({
        success: false,
        message: 'Method not allowed',
      });
    }
  } catch (error) {
    logger.error({
      message: 'Categories API error',
      error: error.message,
      stack: error.stack,
      method: req.method,
    });
    return errorHandler(error, req, res);
  }
}
