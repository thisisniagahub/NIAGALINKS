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

    const { niche, goals, targetAudience } = req.body;

    // Fetch current links
    const links = await db.link.findMany({
      where: {
        userId: currentUser.id,
        archived: false,
      },
      select: {
        title: true,
        url: true,
        isSocial: true,
      },
    });

    const glmClient = getGLMClient();

    const calendar = await glmClient.generateContentCalendar({
      niche,
      currentLinks: links,
      goals,
      targetAudience,
    });

    return res.status(200).json({
      ...calendar,
      success: true,
    });
  } catch (error) {
    console.error('Content Calendar Error:', error);
    return res.status(500).json({
      error: 'Failed to generate content calendar',
      details: error.message,
    });
  }
}
