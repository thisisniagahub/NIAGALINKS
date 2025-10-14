import { db } from '@/lib/db';
import { errorHandler, AuthorizationError } from '@/lib/utils/errorHandler';
import { invalidateLinksCache } from '@/lib/middleware/cache';
import logger from '@/lib/logger';
import serverAuth from '@/lib/serverAuth';

export default async function handler(req, res) {
  try {
    const { linkId } = req.query;

    if (!linkId || typeof linkId !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Invalid request',
        message: 'Link ID is required',
      });
    }

    if (req.method === 'PATCH') {
      // Verify authentication
      const { currentUser } = await serverAuth(req, res);

      if (!currentUser) {
        return res.status(401).json({
          success: false,
          error: 'Authentication required',
          message: 'You must be logged in to update links',
        });
      }

      const { newTitle, newUrl, archived } = req.body;

      // Get the link to find the associated user ID before updating
      const existingLink = await db.link.findUnique({
        where: { id: linkId },
        select: { userId: true },
      });

      if (!existingLink) {
        return res.status(404).json({
          success: false,
          error: 'Link not found',
          message: 'The link does not exist',
        });
      }

      // Verify ownership
      if (existingLink.userId !== currentUser.id) {
        throw new AuthorizationError(
          'You do not have permission to modify this link'
        );
      }

      const updatedLink = await db.link.update({
        where: {
          id: linkId,
        },
        data: {
          title: newTitle,
          url: newUrl,
          archived: archived,
        },
      });

      // Invalidate related caches
      await invalidateLinksCache(existingLink.userId);

      logger.info({
        message: 'Link updated successfully',
        linkId: updatedLink.id,
        userId: existingLink.userId,
        title: updatedLink.title,
      });

      return res.status(200).json({
        success: true,
        data: updatedLink,
        message: 'Link updated successfully',
      });
    } else if (req.method === 'DELETE') {
      // Verify authentication
      const { currentUser } = await serverAuth(req, res);

      if (!currentUser) {
        return res.status(401).json({
          success: false,
          error: 'Authentication required',
          message: 'You must be logged in to delete links',
        });
      }

      // Get the link to find the associated user ID before deletion
      const existingLink = await db.link.findUnique({
        where: { id: linkId },
        select: { userId: true },
      });

      if (!existingLink) {
        return res.status(404).json({
          success: false,
          error: 'Link not found',
          message: 'The link does not exist',
        });
      }

      // Verify ownership
      if (existingLink.userId !== currentUser.id) {
        throw new AuthorizationError(
          'You do not have permission to delete this link'
        );
      }

      await db.link.delete({
        where: {
          id: linkId,
        },
      });

      // Invalidate related caches
      await invalidateLinksCache(existingLink.userId);

      logger.info({
        message: 'Link deleted successfully',
        linkId,
        userId: existingLink.userId,
      });

      return res.status(200).json({
        success: true,
        message: 'Link deleted successfully',
      });
    } else {
      return res.status(405).json({
        success: false,
        error: 'Method not allowed',
        message: `${req.method} method not allowed for this endpoint`,
      });
    }
  } catch (error) {
    logger.error({
      message: 'Link API error',
      error: error.message,
      stack: error.stack,
      method: req.method,
      linkId: req.query.linkId,
    });

    return errorHandler(error, req, res);
  }
}
