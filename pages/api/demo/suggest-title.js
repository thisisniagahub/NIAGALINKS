import { getGLMClient } from '@/lib/ai/glm-client';

// Demo route - NO AUTH REQUIRED (for testing only)
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { currentTitle, url, context } = req.body;

    if (!url || typeof url !== 'string') {
      return res.status(400).json({ error: 'URL is required' });
    }

    const glmClient = getGLMClient();

    const suggestions = await glmClient.suggestLinkTitle({
      currentTitle,
      url,
      context,
    });

    return res.status(200).json({
      ...suggestions,
      success: true,
    });
  } catch (error) {
    console.error('Demo Title Suggestion Error:', error);
    return res.status(500).json({
      error: 'Failed to generate title suggestions',
      details: error.message,
    });
  }
}
