import { getSession } from 'next-auth/react';
import prisma from '@/lib/db';
import { applyTemplate } from '@/lib/templates/template-library';
import { logger } from '@/lib/logger';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const session = await getSession({ req });
    
    if (!session) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { templateId, templateData } = req.body;
    const userId = session.user.id;

    if (!templateId || !templateData) {
      return res.status(400).json({ error: 'Template ID and data required' });
    }

    // Update user profile with template data
    await prisma.user.update({
      where: { id: userId },
      data: {
        themePalette: templateData.theme,
        buttonStyle: templateData.theme.buttonStyle,
      },
    });

    // Delete existing links if requested
    if (req.body.replaceLinks) {
      await prisma.link.deleteMany({
        where: { userId },
      });
    }

    // Create new links from template
    if (templateData.links && templateData.links.length > 0) {
      await prisma.link.createMany({
        data: templateData.links.map(link => ({
          ...link,
          userId,
        })),
      });
    }

    logger.info(`Template ${templateId} applied for user ${userId}`);

    return res.status(200).json({
      success: true,
      message: 'Template applied successfully',
      templateId,
    });
  } catch (error) {
    logger.error('Template apply error:', error);
    return res.status(500).json({ 
      error: 'Failed to apply template',
      details: error.message 
    });
  }
}
