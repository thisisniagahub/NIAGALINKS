/**
 * Link Scheduling Service
 * Handles link activation/deactivation based on schedule
 */

export class SchedulingService {
  /**
   * Check if a link should be visible based on schedule
   * @param {Object} link - Link object with scheduling data
   * @returns {Boolean} Whether link should be visible
   */
  static isLinkActive(link) {
    if (!link.isScheduled) {
      return !link.archived;
    }

    const now = new Date();
    const startDate = link.startDate ? new Date(link.startDate) : null;
    const endDate = link.endDate ? new Date(link.endDate) : null;

    // Check if link is within scheduled timeframe
    if (startDate && now < startDate) {
      return false; // Not started yet
    }

    if (endDate && now > endDate) {
      return false; // Already ended
    }

    return !link.archived;
  }

  /**
   * Get upcoming scheduled links
   * @param {Array} links - Array of links
   * @returns {Array} Links scheduled to activate soon
   */
  static getUpcomingLinks(links) {
    const now = new Date();
    const next24Hours = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    return links.filter((link) => {
      if (!link.isScheduled || !link.startDate) return false;

      const startDate = new Date(link.startDate);
      return startDate > now && startDate <= next24Hours;
    });
  }

  /**
   * Get expiring links
   * @param {Array} links - Array of links
   * @returns {Array} Links expiring soon
   */
  static getExpiringLinks(links) {
    const now = new Date();
    const next24Hours = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    return links.filter((link) => {
      if (!link.isScheduled || !link.endDate) return false;

      const endDate = new Date(link.endDate);
      return endDate > now && endDate <= next24Hours;
    });
  }

  /**
   * Auto-archive expired links
   * @param {Array} links - Array of links
   * @returns {Array} Link IDs that should be archived
   */
  static getExpiredLinks(links) {
    const now = new Date();

    return links
      .filter((link) => {
        if (!link.isScheduled || !link.endDate) return false;
        const endDate = new Date(link.endDate);
        return now > endDate && !link.archived;
      })
      .map((link) => link.id);
  }

  /**
   * Calculate time until link activation/expiration
   * @param {Object} link - Link object
   * @returns {Object} Time information
   */
  static getTimeInfo(link) {
    if (!link.isScheduled) {
      return { status: 'always-active' };
    }

    const now = new Date();
    const startDate = link.startDate ? new Date(link.startDate) : null;
    const endDate = link.endDate ? new Date(link.endDate) : null;

    if (startDate && now < startDate) {
      const msUntilStart = startDate - now;
      return {
        status: 'scheduled',
        startsIn: this.formatDuration(msUntilStart),
        startDate,
      };
    }

    if (endDate && now < endDate) {
      const msUntilEnd = endDate - now;
      return {
        status: 'active',
        endsIn: this.formatDuration(msUntilEnd),
        endDate,
      };
    }

    if (endDate && now > endDate) {
      return {
        status: 'expired',
        endedAt: endDate,
      };
    }

    return { status: 'active' };
  }

  /**
   * Format duration in human-readable form
   * @param {Number} ms - Milliseconds
   * @returns {String} Formatted duration
   */
  static formatDuration(ms) {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} day${days > 1 ? 's' : ''}`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''}`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''}`;
    return `${seconds} second${seconds !== 1 ? 's' : ''}`;
  }

  /**
   * Validate schedule dates
   * @param {Date} startDate - Start date
   * @param {Date} endDate - End date
   * @returns {Object} Validation result
   */
  static validateSchedule(startDate, endDate) {
    const errors = [];

    if (startDate && endDate) {
      if (new Date(startDate) >= new Date(endDate)) {
        errors.push('End date must be after start date');
      }
    }

    if (startDate && new Date(startDate) < new Date()) {
      errors.push('Start date cannot be in the past');
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}

export default SchedulingService;
