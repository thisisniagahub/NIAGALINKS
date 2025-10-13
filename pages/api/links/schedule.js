import serverAuth from '@/lib/serverAuth';
import { db } from '@/lib/db';
import SchedulingService from '@/lib/services/scheduling-service';

export default async function handler(req, res) {
  if (req.method !== 'POST' && req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { currentUser } = await serverAuth(req, res);

    if (!currentUser) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    if (req.method === 'POST') {
      const { linkId, startDate, endDate, isScheduled } = req.body;

      if (!linkId) {
        return res.status(400).json({ error: 'Link ID is required' });
      }

      // Validate dates
      if (isScheduled && startDate && endDate) {
        const validation = SchedulingService.validateSchedule(
          startDate,
          endDate
        );
        if (!validation.isValid) {
          return res.status(400).json({
            error: 'Invalid schedule',
            details: validation.errors,
          });
        }
      }

      // Update link schedule
      const link = await db.link.update({
        where: { id: linkId },
        data: {
          startDate: startDate ? new Date(startDate) : null,
          endDate: endDate ? new Date(endDate) : null,
          isScheduled,
        },
      });

      return res.status(200).json({
        link,
        timeInfo: SchedulingService.getTimeInfo(link),
        success: true,
      });
    }

    if (req.method === 'GET') {
      // Get all scheduled links for user
      const links = await db.link.findMany({
        where: {
          userId: currentUser.id,
          isScheduled: true,
        },
        orderBy: {
          startDate: 'asc',
        },
      });

      const upcomingLinks = SchedulingService.getUpcomingLinks(links);
      const expiringLinks = SchedulingService.getExpiringLinks(links);

      return res.status(200).json({
        links,
        upcoming: upcomingLinks,
        expiring: expiringLinks,
        success: true,
      });
    }
  } catch (error) {
    console.error('Scheduling Error:', error);
    return res.status(500).json({
      error: 'Failed to manage schedule',
      details: error.message,
    });
  }
}
