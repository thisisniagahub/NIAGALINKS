/**
 * QR Code Generation Service
 * Uses qrcode library to generate QR codes for links
 */

import QRCode from 'qrcode';

export class QRCodeService {
  /**
   * Generate QR code for a link
   * @param {String} url - The URL to encode
   * @param {Object} options - QR code styling options
   * @returns {Promise<String>} Base64 encoded QR code image
   */
  static async generateQRCode(url, options = {}) {
    const {
      fgColor = '#000000',
      bgColor = '#FFFFFF',
      size = 300,
      logo = null,
      errorCorrectionLevel = 'M', // L, M, Q, H
    } = options;

    try {
      // Generate QR code using real qrcode library
      const qrOptions = {
        errorCorrectionLevel,
        type: 'image/png',
        quality: 0.95,
        margin: 1,
        color: {
          dark: fgColor,
          light: bgColor,
        },
        width: size,
      };

      // Generate data URL
      const dataUrl = await QRCode.toDataURL(url, qrOptions);

      // Generate SVG version as well
      const svg = await QRCode.toString(url, {
        ...qrOptions,
        type: 'svg',
      });

      return {
        dataUrl,
        svg,
        url,
        size,
        generatedAt: new Date().toISOString(),
      };
    } catch (error) {
      console.error('QR Generation Error:', error);
      throw new Error('Failed to generate QR code');
    }
  }

  /**
   * Generate download URL for QR code
   */
  static async generateDownloadableQR(
    linkId,
    url,
    format = 'png',
    options = {}
  ) {
    const qr = await this.generateQRCode(url, options);

    return {
      ...qr,
      downloadUrl: `/api/qr/download/${linkId}?format=${format}`,
      formats: ['png', 'svg', 'pdf'],
    };
  }

  /**
   * Track QR code scan
   */
  static async trackQRScan(linkId, metadata = {}) {
    const { country, city, device, browser, ipAddress } = metadata;

    return {
      linkId,
      scannedAt: new Date().toISOString(),
      metadata: {
        country,
        city,
        device,
        browser,
        ipAddress,
      },
    };
  }
}

export default QRCodeService;
