import { getGLMClient } from '@/lib/ai/glm-client';

// Demo route - NO AUTH REQUIRED (for testing only)
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message, conversationHistory = [] } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const glmClient = getGLMClient();

    // Mock user context for demo
    const context = {
      name: 'Demo User',
      linksCount: 5,
      totalViews: 150,
    };

    const response = await glmClient.chatAssistant(
      message,
      conversationHistory,
      context
    );

    return res.status(200).json({
      response,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Demo Chat Error:', error);
    return res.status(500).json({
      error: 'Failed to process AI request',
      details: error.message,
    });
  }
}
