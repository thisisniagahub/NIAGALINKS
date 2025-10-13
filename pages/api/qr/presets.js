/**
 * API: Get QR Presets
 * GET /api/qr/presets
 */

import AdvancedQRService from '../../../lib/services/advanced-qr-service';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { type, preset } = req.query;

    // Get all presets if no specific one requested
    if (!type) {
      return res.status(200).json({
        success: true,
        socialPresets: AdvancedQRService.getSocialPresets(),
        stylePresets: AdvancedQRService.getStylePresets(),
        gradientPresets: AdvancedQRService.getGradientPresets(),
        patterns: AdvancedQRService.getAvailablePatterns(),
      });
    }

    // Get specific preset
    let presetData = null;

    if (type === 'social') {
      const presets = AdvancedQRService.getSocialPresets();
      presetData = presets[preset];
    } else if (type === 'style') {
      const presets = AdvancedQRService.getStylePresets();
      presetData = presets[preset];
    } else if (type === 'gradient') {
      const presets = AdvancedQRService.getGradientPresets();
      presetData = presets[preset];
    }

    if (!presetData) {
      return res.status(404).json({
        success: false,
        error: 'Preset not found',
      });
    }

    return res.status(200).json({
      success: true,
      type,
      preset: presetData,
    });
  } catch (error) {
    console.error('Presets API Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to fetch presets',
      details: error.message,
    });
  }
}
