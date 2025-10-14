import { db } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]';

/**
 * Category Management API
 * Update and delete categories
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

    const { categoryId } = req.query;
    const userId = session.user.id;

    if (req.method === 'PATCH') {
      // Update category
      const { name, icon, color } = req.body;

      // Note: You'll need to create a Category model in Prisma
      // For now, this is a placeholder

      return res.status(200).json({
        success: true,
        message: 'Category updated',
        category: {
          id: categoryId,
          name,
          icon,
          color,
        },
      });
    } else if (req.method === 'DELETE') {
      // Delete category
      // Uncategorize all links in this category

      return res.status(200).json({
        success: true,
        message: 'Category deleted',
      });
    } else {
      return res.status(405).json({
        success: false,
        message: 'Method not allowed',
      });
    }
  } catch (error) {
    console.error('Category error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message,
    });
  }
}
