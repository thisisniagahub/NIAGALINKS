/**
 * Smart Link Rules Service
 * Handles geo-targeting, device targeting, and click limits
 */

export class SmartRulesService {
  /**
   * Check if link should be shown based on geo-targeting
   * @param {Object} link - Link with geoTargeting data
   * @param {String} userCountry - User's country code
   * @param {String} userCity - User's city
   * @returns {Boolean} Whether to show link
   */
  static checkGeoTargeting(link, userCountry, userCity = null) {
    if (!link.geoTargeting) return true;

    const { countries, cities, mode = 'include' } = link.geoTargeting;

    // Include mode: show only to specified countries/cities
    if (mode === 'include') {
      if (cities && cities.length > 0) {
        return cities.includes(userCity);
      }
      if (countries && countries.length > 0) {
        return countries.includes(userCountry);
      }
    }

    // Exclude mode: hide from specified countries/cities
    if (mode === 'exclude') {
      if (cities && cities.length > 0) {
        return !cities.includes(userCity);
      }
      if (countries && countries.length > 0) {
        return !countries.includes(userCountry);
      }
    }

    return true;
  }

  /**
   * Check if link should be shown based on device targeting
   * @param {Object} link - Link with deviceTargeting data
   * @param {String} userDevice - User's device type (mobile/desktop/tablet)
   * @param {String} userBrowser - User's browser
   * @returns {Boolean} Whether to show link
   */
  static checkDeviceTargeting(link, userDevice, userBrowser = null) {
    if (!link.deviceTargeting) return true;

    const { devices, browsers, mode = 'include' } = link.deviceTargeting;

    // Include mode: show only to specified devices/browsers
    if (mode === 'include') {
      if (devices && devices.length > 0) {
        if (!devices.includes(userDevice)) return false;
      }
      if (browsers && browsers.length > 0) {
        if (!browsers.includes(userBrowser)) return false;
      }
      return true;
    }

    // Exclude mode: hide from specified devices/browsers
    if (mode === 'exclude') {
      if (devices && devices.length > 0) {
        if (devices.includes(userDevice)) return false;
      }
      if (browsers && browsers.length > 0) {
        if (browsers.includes(userBrowser)) return false;
      }
      return true;
    }

    return true;
  }

  /**
   * Check if link has reached click limit
   * @param {Object} link - Link with clickLimit data
   * @returns {Boolean} Whether link can still be clicked
   */
  static checkClickLimit(link) {
    if (!link.clickLimit) return true;
    return link.clicks < link.clickLimit;
  }

  /**
   * Check if password is correct (for password-protected links)
   * @param {Object} link - Link with password
   * @param {String} inputPassword - User's input password
   * @returns {Boolean} Whether password matches
   */
  static async checkPassword(link, inputPassword) {
    if (!link.isPasswordProtected) return true;

    // In production, use proper password hashing (bcrypt)
    return link.password === inputPassword;
  }

  /**
   * Get user's device info from user agent
   * @param {String} userAgent - User agent string
   * @returns {Object} Device info
   */
  static parseUserAgent(userAgent) {
    const ua = userAgent.toLowerCase();

    // Detect device
    let device = 'desktop';
    if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(userAgent)) {
      device = 'tablet';
    } else if (
      /Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(
        userAgent
      )
    ) {
      device = 'mobile';
    }

    // Detect browser
    let browser = 'unknown';
    if (ua.includes('chrome')) browser = 'chrome';
    else if (ua.includes('safari')) browser = 'safari';
    else if (ua.includes('firefox')) browser = 'firefox';
    else if (ua.includes('edge')) browser = 'edge';
    else if (ua.includes('opera') || ua.includes('opr')) browser = 'opera';

    // Detect OS
    let os = 'unknown';
    if (ua.includes('windows')) os = 'windows';
    else if (ua.includes('mac')) os = 'macos';
    else if (ua.includes('linux')) os = 'linux';
    else if (ua.includes('android')) os = 'android';
    else if (ua.includes('ios') || ua.includes('iphone') || ua.includes('ipad'))
      os = 'ios';

    return { device, browser, os };
  }

  /**
   * Check all rules for a link
   * @param {Object} link - Link with all rules
   * @param {Object} context - User context
   * @returns {Object} Rule check results
   */
  static checkAllRules(link, context) {
    const { country, city, device, browser, password } = context;

    const results = {
      allowed: true,
      reasons: [],
    };

    // Check geo-targeting
    if (!this.checkGeoTargeting(link, country, city)) {
      results.allowed = false;
      results.reasons.push('geo-restriction');
    }

    // Check device targeting
    if (!this.checkDeviceTargeting(link, device, browser)) {
      results.allowed = false;
      results.reasons.push('device-restriction');
    }

    // Check click limit
    if (!this.checkClickLimit(link)) {
      results.allowed = false;
      results.reasons.push('click-limit-reached');
    }

    // Check password
    if (link.isPasswordProtected && !password) {
      results.allowed = false;
      results.reasons.push('password-required');
    }

    return results;
  }

  /**
   * Get available countries list
   */
  static getCountriesList() {
    return [
      { code: 'US', name: 'United States' },
      { code: 'GB', name: 'United Kingdom' },
      { code: 'CA', name: 'Canada' },
      { code: 'AU', name: 'Australia' },
      { code: 'DE', name: 'Germany' },
      { code: 'FR', name: 'France' },
      { code: 'JP', name: 'Japan' },
      { code: 'CN', name: 'China' },
      { code: 'IN', name: 'India' },
      { code: 'BR', name: 'Brazil' },
      { code: 'MY', name: 'Malaysia' },
      { code: 'SG', name: 'Singapore' },
      { code: 'ID', name: 'Indonesia' },
      // Add more countries as needed
    ];
  }
}

export default SmartRulesService;
