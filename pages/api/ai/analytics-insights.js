import serverAuth from '@/lib/serverAuth';
import { getGLMClient } from '@/lib/ai/glm-client';
import { db } from '@/lib/db';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { currentUser } = await serverAuth(req, res);

    if (!currentUser) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    // Fetch user's links with analytics
    const links = await db.link.findMany({
      where: {
        userId: currentUser.id,
        archived: false,
      },
      select: {
        id: true,
        title: true,
        clicks: true,
        uniqueClicks: true,
        qrScans: true,
        createdAt: true,
      },
      orderBy: {
        clicks: 'desc',
      },
    });

    // Mock geographic and device data for now
    // In production, aggregate from ClickEvent model
    const clicksByCountry = [
      { country: 'United States', clicks: 45 },
      { country: 'United Kingdom', clicks: 32 },
      { country: 'Canada', clicks: 28 },
      { country: 'Australia', clicks: 15 },
      { country: 'Germany', clicks: 12 },
    ];

    const clicksByDevice = [
      { device: 'Mobile', clicks: 85 },
      { device: 'Desktop', clicks: 45 },
      { device: 'Tablet', clicks: 12 },
    ];

    const totalClicks = links.reduce((sum, link) => sum + link.clicks, 0);

    const glmClient = getGLMClient();

    const insights = await glmClient.generateAnalyticsInsights({
      links,
      totalViews: currentUser.totalViews || 0,
      totalClicks,
      clicksByCountry,
      clicksByDevice,
      timeRange: 'Last 30 days',
    });

    return res.status(200).json({
      ...insights,
      success: true,
    });
  } catch (error) {
    console.error('Analytics Insights Error:', error);
    return res.status(500).json({
      error: 'Failed to generate analytics insights',
      details: error.message,
    });
  }
}
