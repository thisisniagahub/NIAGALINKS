/**
 * Email Capture & Newsletter Service
 */

export class EmailService {
  /**
   * Validate email format
   */
  static isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Subscribe email to newsletter
   */
  static async subscribe(email, source = 'profile', metadata = {}) {
    if (!this.isValidEmail(email)) {
      throw new Error('Invalid email format');
    }

    return {
      email,
      subscribedAt: new Date().toISOString(),
      source,
      metadata,
      status: 'subscribed',
    };
  }

  /**
   * Export subscribers to CSV
   */
  static async exportToCSV(subscribers) {
    const headers = ['Email', 'Subscribed Date', 'Source', 'Status'];
    const rows = subscribers.map((sub) => [
      sub.email,
      new Date(sub.subscribedAt).toLocaleDateString(),
      sub.source,
      sub.status,
    ]);

    const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join(
      '\n'
    );

    return csv;
  }

  /**
   * Integration with Mailchimp
   */
  static async syncToMailchimp(subscribers, apiKey, listId) {
    // Placeholder for Mailchimp integration
    // In production, use @mailchimp/mailchimp_marketing
    return {
      synced: subscribers.length,
      listId,
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Integration with ConvertKit
   */
  static async syncToConvertKit(subscribers, apiKey, formId) {
    // Placeholder for ConvertKit integration
    return {
      synced: subscribers.length,
      formId,
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Send welcome email
   */
  static async sendWelcomeEmail(email, userName) {
    // Placeholder - integrate with SendGrid, Resend, or similar
    return {
      sent: true,
      email,
      template: 'welcome',
      timestamp: new Date().toISOString(),
    };
  }
}

export default EmailService;
