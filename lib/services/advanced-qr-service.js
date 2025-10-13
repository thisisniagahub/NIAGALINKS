/**
 * Advanced QR Code Service with Styling
 * Uses qr-code-styling library for professional QR codes
 */

// Dynamic import for browser-only library
let QRCodeStyling;
if (typeof window !== 'undefined') {
  import('qr-code-styling').then((module) => {
    QRCodeStyling = module.default;
  });
}

export class AdvancedQRService {
  /**
   * Generate styled QR code with advanced options
   */
  static async generateStyledQR(url, options = {}) {
    // Only run in browser
    if (typeof window === 'undefined') {
      throw new Error('QR generation only works in browser');
    }

    // Wait for QRCodeStyling to load
    if (!QRCodeStyling) {
      const qrModule = await import('qr-code-styling');
      QRCodeStyling = qrModule.default;
    }
    const {
      // Size
      width = 300,
      height = 300,

      // Shape
      shape = 'square', // 'square' or 'circle'

      // Logo/Image
      image = null,
      imageSize = 0.4,
      imageMargin = 20,
      hideBackgroundDots = true,

      // Pattern
      dotsType = 'rounded', // 'rounded', 'dots', 'classy', 'classy-rounded', 'square', 'extra-rounded'
      dotsColor = '#000000',
      dotsGradient = null,

      // Corners Square
      cornersSquareType = 'extra-rounded',
      cornersSquareColor = null,
      cornersSquareGradient = null,

      // Corners Dot
      cornersDotType = 'dot',
      cornersDotColor = null,
      cornersDotGradient = null,

      // Background
      backgroundColor = '#ffffff',
      backgroundGradient = null,

      // QR Options
      errorCorrectionLevel = 'H', // 'L', 'M', 'Q', 'H'

      // Export
      format = 'png', // 'png', 'svg', 'jpeg', 'webp'
    } = options;

    try {
      // Create QR Code instance
      const qrCode = new QRCodeStyling({
        width,
        height,
        type: format === 'svg' ? 'svg' : 'canvas',
        shape,
        data: url,
        image,
        margin: 10,

        qrOptions: {
          typeNumber: 0,
          mode: 'Byte',
          errorCorrectionLevel,
        },

        imageOptions: image
          ? {
              hideBackgroundDots,
              imageSize,
              margin: imageMargin,
              crossOrigin: 'anonymous',
            }
          : undefined,

        dotsOptions: {
          color: dotsColor,
          gradient: dotsGradient,
          type: dotsType,
        },

        backgroundOptions: {
          color: backgroundColor,
          gradient: backgroundGradient,
        },

        cornersSquareOptions: {
          color: cornersSquareColor || dotsColor,
          gradient: cornersSquareGradient,
          type: cornersSquareType,
        },

        cornersDotOptions: {
          color: cornersDotColor || dotsColor,
          gradient: cornersDotGradient,
          type: cornersDotType,
        },
      });

      // Get raw data as blob
      const blob = await qrCode.getRawData(format);

      // Convert blob to data URL
      const dataUrl = await this.blobToDataURL(blob);

      return {
        dataUrl,
        blob,
        format,
        width,
        height,
        url,
        generatedAt: new Date().toISOString(),
        options: {
          dotsType,
          cornersSquareType,
          cornersDotType,
          hasLogo: !!image,
          hasGradient: !!(dotsGradient || backgroundGradient),
        },
      };
    } catch (error) {
      console.error('Advanced QR Generation Error:', error);
      throw new Error('Failed to generate styled QR code');
    }
  }

  /**
   * Convert blob to data URL
   */
  static blobToDataURL(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  /**
   * Generate QR with gradient
   */
  static async generateGradientQR(url, options = {}) {
    const {
      gradientType = 'linear', // 'linear' or 'radial'
      gradientRotation = 0,
      gradientStart = '#667eea',
      gradientEnd = '#764ba2',
      ...otherOptions
    } = options;

    return this.generateStyledQR(url, {
      ...otherOptions,
      dotsGradient: {
        type: gradientType,
        rotation: gradientRotation,
        colorStops: [
          { offset: 0, color: gradientStart },
          { offset: 1, color: gradientEnd },
        ],
      },
    });
  }

  /**
   * Generate QR with logo
   */
  static async generateLogoQR(url, logoUrl, options = {}) {
    return this.generateStyledQR(url, {
      ...options,
      image: logoUrl,
      imageSize: options.logoSize || 0.4,
      errorCorrectionLevel: 'H', // High correction for logo
    });
  }

  /**
   * Social media presets
   */
  static getSocialPresets() {
    return {
      instagram: {
        name: 'Instagram',
        dotsGradient: {
          type: 'linear',
          rotation: Math.PI / 4,
          colorStops: [
            { offset: 0, color: '#f09433' },
            { offset: 0.25, color: '#e6683c' },
            { offset: 0.5, color: '#dc2743' },
            { offset: 0.75, color: '#cc2366' },
            { offset: 1, color: '#bc1888' },
          ],
        },
        dotsType: 'rounded',
        cornersSquareType: 'extra-rounded',
        cornersDotType: 'dot',
      },
      twitter: {
        name: 'Twitter/X',
        dotsColor: '#1DA1F2',
        dotsType: 'rounded',
        cornersSquareType: 'extra-rounded',
        cornersDotType: 'dot',
      },
      linkedin: {
        name: 'LinkedIn',
        dotsColor: '#0077B5',
        dotsType: 'classy-rounded',
        cornersSquareType: 'extra-rounded',
        cornersDotType: 'rounded',
      },
      github: {
        name: 'GitHub',
        dotsColor: '#24292e',
        dotsType: 'rounded',
        cornersSquareType: 'square',
        cornersDotType: 'square',
      },
      youtube: {
        name: 'YouTube',
        dotsColor: '#FF0000',
        dotsType: 'rounded',
        cornersSquareType: 'extra-rounded',
        cornersDotType: 'dot',
      },
      facebook: {
        name: 'Facebook',
        dotsColor: '#1877F2',
        dotsType: 'rounded',
        cornersSquareType: 'extra-rounded',
        cornersDotType: 'dot',
      },
      tiktok: {
        name: 'TikTok',
        dotsGradient: {
          type: 'linear',
          rotation: Math.PI / 4,
          colorStops: [
            { offset: 0, color: '#00f2ea' },
            { offset: 1, color: '#ff0050' },
          ],
        },
        dotsType: 'rounded',
        cornersSquareType: 'extra-rounded',
        cornersDotType: 'dot',
      },
      spotify: {
        name: 'Spotify',
        dotsColor: '#1DB954',
        backgroundColor: '#191414',
        dotsType: 'rounded',
        cornersSquareType: 'extra-rounded',
        cornersDotType: 'dot',
      },
    };
  }

  /**
   * Style presets
   */
  static getStylePresets() {
    return {
      modern: {
        name: 'Modern',
        dotsType: 'rounded',
        cornersSquareType: 'extra-rounded',
        cornersDotType: 'dot',
      },
      classic: {
        name: 'Classic',
        dotsType: 'square',
        cornersSquareType: 'square',
        cornersDotType: 'square',
      },
      minimal: {
        name: 'Minimal',
        dotsType: 'dots',
        cornersSquareType: 'dot',
        cornersDotType: 'dot',
      },
      elegant: {
        name: 'Elegant',
        dotsType: 'classy-rounded',
        cornersSquareType: 'extra-rounded',
        cornersDotType: 'rounded',
      },
      bold: {
        name: 'Bold',
        dotsType: 'extra-rounded',
        cornersSquareType: 'extra-rounded',
        cornersDotType: 'rounded',
      },
      professional: {
        name: 'Professional',
        dotsType: 'classy',
        cornersSquareType: 'square',
        cornersDotType: 'square',
      },
    };
  }

  /**
   * Apply social media preset
   */
  static async generateSocialQR(url, platform, options = {}) {
    const presets = this.getSocialPresets();
    const preset = presets[platform.toLowerCase()];

    if (!preset) {
      throw new Error(`Unknown social platform: ${platform}`);
    }

    return this.generateStyledQR(url, {
      ...preset,
      ...options,
    });
  }

  /**
   * Apply style preset
   */
  static async generatePresetQR(url, styleName, options = {}) {
    const presets = this.getStylePresets();
    const preset = presets[styleName.toLowerCase()];

    if (!preset) {
      throw new Error(`Unknown style preset: ${styleName}`);
    }

    return this.generateStyledQR(url, {
      ...preset,
      ...options,
    });
  }

  /**
   * Get available patterns
   */
  static getAvailablePatterns() {
    return {
      dots: [
        { id: 'rounded', name: 'Rounded', description: 'Smooth rounded dots' },
        { id: 'dots', name: 'Dots', description: 'Circular dots' },
        { id: 'classy', name: 'Classy', description: 'Elegant style' },
        {
          id: 'classy-rounded',
          name: 'Classy Rounded',
          description: 'Elegant with rounded corners',
        },
        { id: 'square', name: 'Square', description: 'Classic square pattern' },
        {
          id: 'extra-rounded',
          name: 'Extra Rounded',
          description: 'Very smooth corners',
        },
      ],
      corners: [
        { id: 'dot', name: 'Dot', description: 'Circular corner' },
        { id: 'square', name: 'Square', description: 'Square corner' },
        {
          id: 'extra-rounded',
          name: 'Extra Rounded',
          description: 'Very smooth corner',
        },
        { id: 'rounded', name: 'Rounded', description: 'Rounded corner' },
        { id: 'dots', name: 'Dots', description: 'Dotted corner' },
        { id: 'classy', name: 'Classy', description: 'Elegant corner' },
        {
          id: 'classy-rounded',
          name: 'Classy Rounded',
          description: 'Elegant rounded corner',
        },
      ],
    };
  }

  /**
   * Get gradient presets
   */
  static getGradientPresets() {
    return {
      sunset: {
        name: 'Sunset',
        type: 'linear',
        rotation: Math.PI / 4,
        colorStops: [
          { offset: 0, color: '#ff6b6b' },
          { offset: 1, color: '#ffd93d' },
        ],
      },
      ocean: {
        name: 'Ocean',
        type: 'linear',
        rotation: Math.PI / 2,
        colorStops: [
          { offset: 0, color: '#667eea' },
          { offset: 1, color: '#764ba2' },
        ],
      },
      forest: {
        name: 'Forest',
        type: 'linear',
        rotation: 0,
        colorStops: [
          { offset: 0, color: '#134e5e' },
          { offset: 1, color: '#71b280' },
        ],
      },
      fire: {
        name: 'Fire',
        type: 'radial',
        colorStops: [
          { offset: 0, color: '#ff0844' },
          { offset: 1, color: '#ffb199' },
        ],
      },
      purple: {
        name: 'Purple Dream',
        type: 'linear',
        rotation: Math.PI / 4,
        colorStops: [
          { offset: 0, color: '#a8edea' },
          { offset: 1, color: '#fed6e3' },
        ],
      },
    };
  }
}

export default AdvancedQRService;
