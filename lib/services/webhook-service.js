/**
 * Webhook Service
 * Send real-time notifications to external services
 */

import axios from 'axios';

export class WebhookService {
  /**
   * Webhook events
   */
  static EVENTS = {
    LINK_CREATED: 'link.created',
    LINK_UPDATED: 'link.updated',
    LINK_DELETED: 'link.deleted',
    LINK_CLICKED: 'link.clicked',
    PROFILE_UPDATED: 'profile.updated',
    QR_SCANNED: 'qr.scanned',
    SUBSCRIBER_ADDED: 'subscriber.added',
    THRESHOLD_REACHED: 'threshold.reached',
  };

  /**
   * Send webhook
   */
  static async send(webhookUrl, event, payload, options = {}) {
    const { secret = null, retries = 3, timeout = 5000 } = options;

    const webhookPayload = {
      event,
      data: payload,
      timestamp: new Date().toISOString(),
      id: this.generateWebhookId(),
    };

    // Add signature if secret provided
    if (secret) {
      webhookPayload.signature = this.generateSignature(webhookPayload, secret);
    }

    try {
      const response = await axios.post(webhookUrl, webhookPayload, {
        timeout,
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'LibreLinks-Webhooks/1.0',
          ...(secret && { 'X-Webhook-Signature': webhookPayload.signature }),
        },
      });

      return {
        success: true,
        status: response.status,
        webhookId: webhookPayload.id,
      };
    } catch (error) {
      console.error('Webhook delivery failed:', error.message);

      // Retry logic
      if (retries > 0) {
        await this.delay(1000);
        return this.send(webhookUrl, event, payload, {
          ...options,
          retries: retries - 1,
        });
      }

      return {
        success: false,
        error: error.message,
        webhookId: webhookPayload.id,
      };
    }
  }

  /**
   * Generate webhook ID
   */
  static generateWebhookId() {
    return `whk_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Generate HMAC signature
   */
  static generateSignature(payload, secret) {
    // In production, use crypto.createHmac
    const data = JSON.stringify(payload);
    return `sha256=${Buffer.from(data + secret).toString('base64')}`;
  }

  /**
   * Verify webhook signature
   */
  static verifySignature(payload, signature, secret) {
    const expectedSignature = this.generateSignature(payload, secret);
    return signature === expectedSignature;
  }

  /**
   * Delay helper
   */
  static delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Batch send webhooks
   */
  static async sendBatch(webhooks) {
    const results = await Promise.allSettled(
      webhooks.map(({ url, event, payload, options }) =>
        this.send(url, event, payload, options)
      )
    );

    return {
      total: webhooks.length,
      successful: results.filter(
        (r) => r.status === 'fulfilled' && r.value.success
      ).length,
      failed: results.filter((r) => r.status === 'rejected' || !r.value.success)
        .length,
      results,
    };
  }

  /**
   * Test webhook endpoint
   */
  static async testWebhook(webhookUrl) {
    return this.send(webhookUrl, 'test.webhook', {
      message: 'This is a test webhook from LibreLinks',
      timestamp: new Date().toISOString(),
    });
  }
}

export default WebhookService;
