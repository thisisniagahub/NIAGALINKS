import { getSession } from 'next-auth/react';
import linkHealthMonitor from '@/lib/services/link-health-monitor';
import { logger } from '@/lib/logger';

export default async function handler(req, res) {
  try {
    const session = await getSession({ req });
    
    if (!session) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const userId = session.user.id;

    if (req.method === 'GET') {
      // Get health statistics
      const stats = await linkHealthMonitor.getHealthStats(userId);
      return res.status(200).json(stats);
      
    } else if (req.method === 'POST') {
      const { action, linkId, urls } = req.body;

      switch (action) {
        case 'check-all':
          // Check all user links
          const results = await linkHealthMonitor.checkUserLinks(userId);
          return res.status(200).json(results);

        case 'check-single':
          // Check single link
          if (!linkId) {
            return res.status(400).json({ error: 'Link ID required' });
          }
          const link = await prisma.link.findFirst({
            where: { id: linkId, userId },
          });
          
          if (!link) {
            return res.status(404).json({ error: 'Link not found' });
          }
          
          const health = await linkHealthMonitor.checkLink(link.url);
          return res.status(200).json(health);

        case 'bulk-check':
          // Check multiple URLs
          if (!urls || !Array.isArray(urls)) {
            return res.status(400).json({ error: 'URLs array required' });
          }
          const bulkResults = await linkHealthMonitor.bulkCheck(urls);
          return res.status(200).json(bulkResults);

        case 'auto-fix':
          // Auto-fix broken links
          const fixes = await linkHealthMonitor.autoFixLinks(userId);
          return res.status(200).json(fixes);

        default:
          return res.status(400).json({ error: 'Invalid action' });
      }
      
    } else {
      res.setHeader('Allow', ['GET', 'POST']);
      return res.status(405).json({ error: 'Method not allowed' });
    }
  } catch (error) {
    logger.error('Link health check error:', error);
    return res.status(500).json({ 
      error: 'Failed to check link health',
      details: error.message 
    });
  }
}
