/**
 * API: Generate Gradient QR Code
 * POST /api/qr/generate-gradient
 */

import AdvancedQRService from '../../../lib/services/advanced-qr-service';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { url, options = {} } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    // Generate gradient QR code
    const qr = await AdvancedQRService.generateGradientQR(url, options);

    return res.status(200).json({
      success: true,
      qr,
      message: 'Gradient QR code generated successfully',
    });
  } catch (error) {
    console.error('Gradient QR Generation API Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to generate gradient QR code',
      details: error.message,
    });
  }
}
