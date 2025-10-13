/**
 * UTM Parameter Builder & Tracking Service
 */

export class UTMService {
  /**
   * Generate UTM parameters
   */
  static buildUTMUrl(baseUrl, params = {}) {
    const {
      source = '',
      medium = '',
      campaign = '',
      term = '',
      content = '',
    } = params;

    const url = new URL(baseUrl);
    const utmParams = {};

    if (source) utmParams.utm_source = source;
    if (medium) utmParams.utm_medium = medium;
    if (campaign) utmParams.utm_campaign = campaign;
    if (term) utmParams.utm_term = term;
    if (content) utmParams.utm_content = content;

    Object.entries(utmParams).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });

    return url.toString();
  }

  /**
   * Parse UTM parameters from URL
   */
  static parseUTM(url) {
    try {
      const urlObj = new URL(url);
      return {
        source: urlObj.searchParams.get('utm_source') || '',
        medium: urlObj.searchParams.get('utm_medium') || '',
        campaign: urlObj.searchParams.get('utm_campaign') || '',
        term: urlObj.searchParams.get('utm_term') || '',
        content: urlObj.searchParams.get('utm_content') || '',
      };
    } catch (error) {
      return null;
    }
  }

  /**
   * Campaign presets
   */
  static getCampaignPresets() {
    return [
      {
        name: 'Social Media Post',
        source: 'social',
        medium: 'social',
        campaign: 'social_campaign',
      },
      {
        name: 'Email Newsletter',
        source: 'newsletter',
        medium: 'email',
        campaign: 'email_campaign',
      },
      {
        name: 'Instagram Bio',
        source: 'instagram',
        medium: 'social',
        campaign: 'bio_link',
      },
      {
        name: 'YouTube Description',
        source: 'youtube',
        medium: 'video',
        campaign: 'video_description',
      },
      {
        name: 'Blog Post',
        source: 'blog',
        medium: 'referral',
        campaign: 'blog_post',
      },
      {
        name: 'Paid Ad',
        source: 'google',
        medium: 'cpc',
        campaign: 'paid_ad',
      },
    ];
  }

  /**
   * Validate UTM parameters
   */
  static validateUTM(params) {
    const errors = [];

    if (!params.source) {
      errors.push('Source is required');
    }

    if (!params.medium) {
      errors.push('Medium is required');
    }

    if (!params.campaign) {
      errors.push('Campaign is required');
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  /**
   * Track UTM campaign performance
   */
  static async trackCampaign(utmParams, linkId, clickData = {}) {
    return {
      linkId,
      utm: utmParams,
      clickData,
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Generate campaign report
   */
  static async generateCampaignReport(campaigns) {
    const grouped = {};

    campaigns.forEach((campaign) => {
      const key = `${campaign.utm.source}-${campaign.utm.medium}-${campaign.utm.campaign}`;
      if (!grouped[key]) {
        grouped[key] = {
          ...campaign.utm,
          clicks: 0,
          uniqueClicks: 0,
          conversions: 0,
        };
      }
      grouped[key].clicks++;
    });

    return Object.values(grouped);
  }
}

export default UTMService;
