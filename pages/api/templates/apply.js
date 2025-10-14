import { getSession } from 'next-auth/react';
import { db } from '@/lib/db';
import { getTemplateById } from '@/lib/templates/business-templates';
import { logger } from '@/lib/logger';

/**
 * Apply Template API
 * Applies a business template to user's profile
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({
      success: false,
      error: 'Method not allowed',
    });
  }

  try {
    const session = await getSession({ req });

    if (!session) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
      });
    }

    const { templateId, theme, bio, links } = req.body;
    const userId = session.user.id;

    if (!templateId) {
      return res.status(400).json({
        success: false,
        error: 'Template ID is required',
      });
    }

    // Get template details from business templates
    const template = getTemplateById(templateId);

    if (!template) {
      return res.status(404).json({
        success: false,
        error: 'Template not found',
      });
    }

    // Prepare theme data
    const themeData = {
      name: template.name,
      background: theme?.background || template.theme.background,
      palette: [
        theme?.background || template.theme.background,
        theme?.buttonBg || template.theme.buttonBg,
        theme?.accentColor || template.theme.accentColor,
        theme?.buttonColor || template.theme.buttonColor,
      ],
    };

    // Update user profile with template
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        bio: bio || template.suggestedBio,
        themePalette: themeData,
        buttonStyle: theme?.buttonStyle || template.theme.buttonStyle,
      },
    });

    // Get user's existing links count for proper ordering
    const existingLinksCount = await prisma.link.count({
      where: { userId },
    });

    // Add template links (if provided)
    let linksAdded = 0;
    if (links && links.length > 0) {
      const linksToCreate = links.map((link, index) => ({
        title: link.title,
        url: link.url,
        isSocial: link.isSocial || false,
        userId,
        order: existingLinksCount + index,
        archived: false,
      }));

      await prisma.link.createMany({
        data: linksToCreate,
      });

      linksAdded = linksToCreate.length;
    }

    logger.info(`Template ${templateId} applied for user ${userId}`);

    return res.status(200).json({
      success: true,
      message: 'Template applied successfully',
      data: {
        user: updatedUser,
        template: {
          id: template.id,
          name: template.name,
          industry: template.industry,
        },
        linksAdded,
      },
    });
  } catch (error) {
    logger.error('Template apply error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to apply template',
      details: error.message,
    });
  }
}
