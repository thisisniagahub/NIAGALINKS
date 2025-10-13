import serverAuth from '@/lib/serverAuth';
import { getGLMClient } from '@/lib/ai/glm-client';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { currentUser } = await serverAuth(req, res);

    if (!currentUser) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { name, occupation, interests, tone = 'professional' } = req.body;

    const glmClient = getGLMClient();

    const bios = await glmClient.generateBio({
      name: name || currentUser.name,
      occupation,
      interests,
      tone,
    });

    return res.status(200).json({
      bios,
      success: true,
    });
  } catch (error) {
    console.error('Bio Generation Error:', error);
    return res.status(500).json({
      error: 'Failed to generate bio suggestions',
      details: error.message,
    });
  }
}
