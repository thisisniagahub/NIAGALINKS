import serverAuth from '@/lib/serverAuth';
import { getGLMClient } from '@/lib/ai/glm-client';
import {
  errorHandler,
  ValidationError,
  RateLimitError,
} from '@/lib/utils/errorHandler';
import { chatSchema } from '@/lib/validators/schemas';
import { aiLimiter } from '@/lib/middleware/rateLimiter';
import logger from '@/lib/logger';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '1mb',
    },
  },
};

export default async function handler(req, res) {
  // Apply rate limiting
  await new Promise((resolve, reject) => {
    aiLimiter(req, res, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });

  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      error: 'Method not allowed',
      message: 'Only POST method is allowed for this endpoint',
    });
  }

  try {
    const { currentUser } = await serverAuth(req, res);

    if (!currentUser) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
        message: 'You must be logged in to use AI features',
      });
    }

    // Validate request body
    const { error, value } = chatSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      throw new ValidationError(
        'Invalid chat data',
        error.details.map((detail) => detail.message)
      );
    }

    const { message, conversationHistory = [] } = value;

    // Check message length
    if (message.length > 1000) {
      return res.status(400).json({
        success: false,
        error: 'Message too long',
        message: 'Message must be less than 1000 characters',
      });
    }

    // Check conversation history length
    if (conversationHistory.length > 10) {
      return res.status(400).json({
        success: false,
        error: 'Conversation too long',
        message: 'Conversation history is limited to 10 messages',
      });
    }

    const glmClient = getGLMClient();

    // Get user context
    const context = {
      name: currentUser.name,
      handle: currentUser.handle,
      linksCount: await getUserLinksCount(currentUser.id),
      totalViews: currentUser.totalViews,
    };

    logger.info({
      message: 'AI chat request',
      userId: currentUser.id,
      messageLength: message.length,
      conversationLength: conversationHistory.length,
    });

    const response = await glmClient.chatAssistant(
      message,
      conversationHistory,
      context
    );

    logger.info({
      message: 'AI chat response generated',
      userId: currentUser.id,
      responseLength: response.length,
    });

    return res.status(200).json({
      success: true,
      data: {
        response,
        timestamp: new Date().toISOString(),
        context: {
          linksCount: context.linksCount,
          totalViews: context.totalViews,
        },
      },
    });
  } catch (error) {
    logger.error({
      message: 'AI Chat Error',
      error: error.message,
      stack: error.stack,
      userId: req.user?.id,
      method: req.method,
      url: req.url,
    });

    return errorHandler(error, req, res);
  }
}

async function getUserLinksCount(userId) {
  try {
    const { db } = await import('@/lib/db');
    const count = await db.link.count({
      where: {
        userId,
        archived: false,
      },
    });
    return count;
  } catch (error) {
    logger.error({
      message: 'Error counting user links',
      error: error.message,
      userId,
    });
    return 0;
  }
}
