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
    console.error('Title Suggestion Error:', error);
    return res.status(500).json({
      error: 'Failed to generate title suggestions',
      details: error.message,
    });
  }
}
