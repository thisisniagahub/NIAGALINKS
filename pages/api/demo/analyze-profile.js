import { getGLMClient } from '@/lib/ai/glm-client';

// Demo route - NO AUTH REQUIRED (for testing only)
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Mock profile data for demo
    const mockProfileData = {
      name: 'Demo User',
      bio: 'Passionate developer and content creator',
      links: [
        { title: 'My Portfolio', clicks: 45, isSocial: false },
        { title: 'GitHub', clicks: 32, isSocial: true },
        { title: 'Twitter', clicks: 28, isSocial: true },
        { title: 'Blog', clicks: 18, isSocial: false },
        { title: 'YouTube', clicks: 12, isSocial: true },
      ],
      totalViews: 150,
      totalClicks: 135,
    };

    const glmClient = getGLMClient();

    const analysis = await glmClient.analyzeProfile(mockProfileData);

    return res.status(200).json({
      ...analysis,
      success: true,
    });
  } catch (error) {
    console.error('Demo Profile Analysis Error:', error);
    return res.status(500).json({
      error: 'Failed to analyze profile',
      details: error.message,
    });
  }
}
