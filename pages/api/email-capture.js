import { db } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from './auth/[...nextauth]';
import { emailCaptureSchema } from '@/lib/validators/schemas';
import { errorHandler, ValidationError } from '@/lib/utils/errorHandler';
import logger from '@/lib/logger';

/**
 * Email Capture API
 * Store and retrieve captured emails
 */
export default async function handler(req, res) {
  try {
    if (req.method === 'POST') {
      // Validate request body
      const { error, value } = emailCaptureSchema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true,
      });

      if (error) {
        throw new ValidationError(
          'Invalid email capture data',
          error.details.map((detail) => detail.message)
        );
      }

      const { email, name, source, profileId } = value;

      // Verify user exists if profileId provided
      if (profileId) {
        const user = await db.user.findUnique({
          where: { id: profileId },
        });

        if (!user) {
          return res.status(404).json({
            success: false,
            message: 'User not found',
          });
        }
      }

      // Log email capture (for now just logging, you can create EmailCapture model later)
      logger.info({
        message: 'Email captured',
        email,
        name,
        source,
        profileId,
        timestamp: new Date(),
      });

      return res.status(200).json({
        success: true,
        message: 'Email captured successfully',
      });
    } else if (req.method === 'GET') {
      // Get captured emails (requires authentication)
      const session = await getServerSession(req, res, authOptions);

      if (!session) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
        });
      }

      // Return captured emails for the authenticated user
      // In production, fetch from proper EmailCapture model

      return res.status(200).json({
        success: true,
        emails: [], // Replace with actual data from database
      });
    } else {
      return res.status(405).json({
        success: false,
        message: 'Method not allowed',
      });
    }
  } catch (error) {
    logger.error({
      message: 'Email capture error',
      error: error.message,
      stack: error.stack,
      method: req.method,
    });
    return errorHandler(error, req, res);
  }
}
