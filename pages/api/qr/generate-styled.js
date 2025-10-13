/**
 * API: Generate Styled QR Code
 * POST /api/qr/generate-styled
 */

import AdvancedQRService from '../../../lib/services/advanced-qr-service';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { url, linkId, options = {} } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    // Generate styled QR code
    const qr = await AdvancedQRService.generateStyledQR(url, options);

    return res.status(200).json({
      success: true,
      qr,
      linkId,
      message: 'QR code generated successfully',
    });
  } catch (error) {
    console.error('QR Generation API Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to generate QR code',
      details: error.message,
    });
  }
}
