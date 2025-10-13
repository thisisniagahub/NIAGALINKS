import { getGLMClient } from '@/lib/ai/glm-client';

// Demo route - NO AUTH REQUIRED (for testing only)
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, occupation, interests, tone = 'professional' } = req.body;

    const glmClient = getGLMClient();

    const bios = await glmClient.generateBio({
      name: name || 'Demo User',
      occupation,
      interests,
      tone,
    });

    return res.status(200).json({
      bios,
      success: true,
    });
  } catch (error) {
    console.error('Demo Bio Generation Error:', error);
    return res.status(500).json({
      error: 'Failed to generate bio suggestions',
      details: error.message,
    });
  }
}
