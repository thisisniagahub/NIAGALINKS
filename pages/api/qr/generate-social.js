/**
 * API: Generate Social Media QR Code
 * POST /api/qr/generate-social
 */

import AdvancedQRService from '../../../lib/services/advanced-qr-service';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { url, platform, options = {} } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    if (!platform) {
      return res.status(400).json({ error: 'Platform is required' });
    }

    // Generate social media QR code
    const qr = await AdvancedQRService.generateSocialQR(url, platform, options);

    return res.status(200).json({
      success: true,
      qr,
      platform,
      message: `${platform} QR code generated successfully`,
    });
  } catch (error) {
    console.error('Social QR Generation API Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to generate social QR code',
      details: error.message,
    });
  }
}
