import { db } from '@/lib/db';
import { logger } from '@/lib/logger';

export default async function handler(req, res) {
  const { linkId } = req.query;

  try {
    if (req.method === 'GET') {
      // Get reactions for a link
      const link = await prisma.link.findUnique({
        where: { id: linkId },
        select: { reactions: true },
      });

      if (!link) {
        return res.status(404).json({ error: 'Link not found' });
      }

      return res.status(200).json({
        reactions: link.reactions || {},
        linkId,
      });
    } else if (req.method === 'POST') {
      const { reactionType, action } = req.body;

      // Get visitor ID from session or create anonymous ID
      const visitorId =
        req.cookies.visitorId ||
        `anon-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

      // Set visitor cookie if not present
      if (!req.cookies.visitorId) {
        res.setHeader(
          'Set-Cookie',
          `visitorId=${visitorId}; Path=/; Max-Age=${
            60 * 60 * 24 * 365
          }; SameSite=Lax`
        );
      }

      // Validate reaction type
      const validReactions = [
        'love',
        'like',
        'star',
        'sparkles',
        'fire',
        'rocket',
      ];
      if (!validReactions.includes(reactionType)) {
        return res.status(400).json({ error: 'Invalid reaction type' });
      }

      // Get current link data
      const link = await prisma.link.findUnique({
        where: { id: linkId },
        select: {
          reactions: true,
          reactionHistory: true,
        },
      });

      if (!link) {
        return res.status(404).json({ error: 'Link not found' });
      }

      const reactions = link.reactions || {};
      const history = link.reactionHistory || {};

      // Track unique visitors per reaction type
      const visitorReactions = history[visitorId] || [];

      if (action === 'add') {
        // Add reaction
        if (!visitorReactions.includes(reactionType)) {
          reactions[reactionType] = (reactions[reactionType] || 0) + 1;
          visitorReactions.push(reactionType);
        }
      } else if (action === 'remove') {
        // Remove reaction
        const index = visitorReactions.indexOf(reactionType);
        if (index > -1) {
          reactions[reactionType] = Math.max(
            0,
            (reactions[reactionType] || 0) - 1
          );
          visitorReactions.splice(index, 1);
        }
      }

      // Update history
      if (visitorReactions.length > 0) {
        history[visitorId] = visitorReactions;
      } else {
        delete history[visitorId];
      }

      // Update link with new reactions
      await prisma.link.update({
        where: { id: linkId },
        data: {
          reactions,
          reactionHistory: history,
        },
      });

      // Log reaction event for analytics
      logger.info(`Reaction ${action} for link ${linkId}:`, {
        linkId,
        reactionType,
        action,
        visitorId,
      });

      return res.status(200).json({
        success: true,
        reactions,
        userReactions: visitorReactions,
      });
    } else {
      res.setHeader('Allow', ['GET', 'POST']);
      return res.status(405).json({ error: 'Method not allowed' });
    }
  } catch (error) {
    logger.error('Reaction API error:', error);
    return res.status(500).json({
      error: 'Failed to process reaction',
      details: error.message,
    });
  }
}
