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

    // Fetch user's links
    const links = await db.link.findMany({
      where: {
        userId: currentUser.id,
      },
      select: {
        title: true,
        clicks: true,
        isSocial: true,
        archived: false,
      },
      orderBy: {
        clicks: 'desc',
      },
    });

    const totalClicks = links.reduce((sum, link) => sum + link.clicks, 0);

    const glmClient = getGLMClient();

    const analysis = await glmClient.analyzeProfile({
      name: currentUser.name,
      bio: currentUser.bio,
      links: links.filter((l) => !l.archived),
      totalViews: currentUser.totalViews || 0,
      totalClicks,
    });

    return res.status(200).json({
      ...analysis,
      success: true,
    });
  } catch (error) {
    console.error('Profile Analysis Error:', error);
    return res.status(500).json({
      error: 'Failed to analyze profile',
      details: error.message,
    });
  }
}
