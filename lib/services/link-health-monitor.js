/**
 * Link Health Monitor Service
 * Monitors links for availability and performance
 */

import axios from 'axios';
import prisma from '../db';
import { logger } from '../logger';

class LinkHealthMonitor {
  constructor() {
    this.checkInterval = 60 * 60 * 1000; // 1 hour
    this.timeout = 5000; // 5 seconds
  }

  /**
   * Check single link health
   */
  async checkLink(url) {
    try {
      const startTime = Date.now();
      const response = await axios.head(url, {
        timeout: this.timeout,
        validateStatus: () => true,
        maxRedirects: 5,
      });
      
      const responseTime = Date.now() - startTime;
      
      return {
        url,
        status: response.status,
        statusText: response.statusText,
        responseTime,
        isHealthy: response.status >= 200 && response.status < 400,
        redirectUrl: response.request?.res?.responseUrl !== url ? response.request?.res?.responseUrl : null,
        checkedAt: new Date(),
      };
    } catch (error) {
      logger.error(`Link health check failed for ${url}:`, error);
      
      return {
        url,
        status: 0,
        statusText: error.message,
        responseTime: 0,
        isHealthy: false,
        error: error.message,
        checkedAt: new Date(),
      };
    }
  }

  /**
   * Check all links for a user
   */
  async checkUserLinks(userId) {
    try {
      const links = await prisma.link.findMany({
        where: { userId, archived: false },
        select: { id: true, url: true, title: true },
      });

      const results = await Promise.all(
        links.map(async (link) => {
          const health = await this.checkLink(link.url);
          
          // Update link health status in database
          await prisma.link.update({
            where: { id: link.id },
            data: {
              healthStatus: health.isHealthy ? 'healthy' : 'unhealthy',
              lastHealthCheck: health.checkedAt,
              healthDetails: health,
            },
          });

          return {
            linkId: link.id,
            title: link.title,
            ...health,
          };
        })
      );

      return {
        userId,
        totalLinks: links.length,
        healthyLinks: results.filter(r => r.isHealthy).length,
        unhealthyLinks: results.filter(r => !r.isHealthy).length,
        results,
        checkedAt: new Date(),
      };
    } catch (error) {
      logger.error(`Failed to check links for user ${userId}:`, error);
      throw error;
    }
  }

  /**
   * Get link health statistics
   */
  async getHealthStats(userId) {
    try {
      const links = await prisma.link.findMany({
        where: { userId },
        select: {
          id: true,
          title: true,
          url: true,
          healthStatus: true,
          lastHealthCheck: true,
          healthDetails: true,
        },
      });

      const stats = {
        total: links.length,
        healthy: 0,
        unhealthy: 0,
        unchecked: 0,
        broken: [],
        slow: [],
        redirected: [],
      };

      links.forEach(link => {
        if (!link.healthStatus || !link.lastHealthCheck) {
          stats.unchecked++;
        } else if (link.healthStatus === 'healthy') {
          stats.healthy++;
          
          // Check for slow links (> 3 seconds)
          if (link.healthDetails?.responseTime > 3000) {
            stats.slow.push({
              id: link.id,
              title: link.title,
              url: link.url,
              responseTime: link.healthDetails.responseTime,
            });
          }
          
          // Check for redirects
          if (link.healthDetails?.redirectUrl) {
            stats.redirected.push({
              id: link.id,
              title: link.title,
              originalUrl: link.url,
              redirectUrl: link.healthDetails.redirectUrl,
            });
          }
        } else {
          stats.unhealthy++;
          stats.broken.push({
            id: link.id,
            title: link.title,
            url: link.url,
            status: link.healthDetails?.status,
            error: link.healthDetails?.error,
          });
        }
      });

      return stats;
    } catch (error) {
      logger.error(`Failed to get health stats for user ${userId}:`, error);
      throw error;
    }
  }

  /**
   * Auto-fix common link issues
   */
  async autoFixLinks(userId) {
    const fixes = [];
    
    try {
      const links = await prisma.link.findMany({
        where: { userId, healthStatus: 'unhealthy' },
        select: { id: true, url: true, title: true, healthDetails: true },
      });

      for (const link of links) {
        let fixedUrl = link.url;
        let fixed = false;

        // Try common fixes
        if (!fixedUrl.startsWith('http')) {
          // Add https:// if missing
          fixedUrl = 'https://' + fixedUrl;
          fixed = true;
        } else if (fixedUrl.startsWith('http://')) {
          // Try upgrading to https
          fixedUrl = fixedUrl.replace('http://', 'https://');
          fixed = true;
        }

        if (fixed) {
          const health = await this.checkLink(fixedUrl);
          
          if (health.isHealthy) {
            await prisma.link.update({
              where: { id: link.id },
              data: {
                url: fixedUrl,
                healthStatus: 'healthy',
                lastHealthCheck: health.checkedAt,
                healthDetails: health,
              },
            });

            fixes.push({
              linkId: link.id,
              title: link.title,
              originalUrl: link.url,
              fixedUrl,
              status: 'fixed',
            });
          }
        }
      }

      return {
        totalFixed: fixes.length,
        fixes,
      };
    } catch (error) {
      logger.error(`Failed to auto-fix links for user ${userId}:`, error);
      throw error;
    }
  }

  /**
   * Schedule periodic health checks
   */
  startMonitoring(userId) {
    const checkHealth = async () => {
      logger.info(`Running scheduled health check for user ${userId}`);
      await this.checkUserLinks(userId);
    };

    // Initial check
    checkHealth();

    // Schedule periodic checks
    return setInterval(checkHealth, this.checkInterval);
  }

  /**
   * Bulk check multiple URLs
   */
  async bulkCheck(urls) {
    const results = await Promise.all(
      urls.map(url => this.checkLink(url))
    );

    return {
      total: urls.length,
      healthy: results.filter(r => r.isHealthy).length,
      unhealthy: results.filter(r => !r.isHealthy).length,
      results,
    };
  }
}

export default new LinkHealthMonitor();
