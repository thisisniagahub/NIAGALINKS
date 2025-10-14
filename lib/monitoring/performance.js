/**
 * Performance Monitoring Module
 * Tracks application performance metrics
 */

class PerformanceMonitor {
  constructor() {
    this.metrics = {
      requestCount: 0,
      errorCount: 0,
      avgResponseTime: 0,
      totalResponseTime: 0,
      startTime: Date.now(),
      lastReset: Date.now(),
    };
  }

  /**
   * Record a request
   * @param {number} responseTime - Response time in ms
   * @param {boolean} isError - Whether request resulted in error
   */
  recordRequest(responseTime, isError = false) {
    this.metrics.requestCount++;
    this.metrics.totalResponseTime += responseTime;
    this.metrics.avgResponseTime =
      this.metrics.totalResponseTime / this.metrics.requestCount;

    if (isError) {
      this.metrics.errorCount++;
    }
  }

  /**
   * Get current metrics
   */
  getMetrics() {
    const uptime = Date.now() - this.metrics.startTime;
    const requestsPerSecond = this.metrics.requestCount / (uptime / 1000);
    const errorRate =
      this.metrics.requestCount > 0
        ? (this.metrics.errorCount / this.metrics.requestCount) * 100
        : 0;

    return {
      uptime: Math.round(uptime / 1000), // seconds
      requestCount: this.metrics.requestCount,
      errorCount: this.metrics.errorCount,
      errorRate: `${errorRate.toFixed(2)}%`,
      avgResponseTime: `${Math.round(this.metrics.avgResponseTime)}ms`,
      requestsPerSecond: requestsPerSecond.toFixed(2),
      memoryUsage: {
        heapUsed: `${Math.round(
          process.memoryUsage().heapUsed / 1024 / 1024
        )}MB`,
        heapTotal: `${Math.round(
          process.memoryUsage().heapTotal / 1024 / 1024
        )}MB`,
      },
    };
  }

  /**
   * Reset metrics
   */
  reset() {
    this.metrics = {
      requestCount: 0,
      errorCount: 0,
      avgResponseTime: 0,
      totalResponseTime: 0,
      startTime: Date.now(),
      lastReset: Date.now(),
    };
  }
}

// Singleton instance
const monitor = new PerformanceMonitor();

// Export functions
export const recordRequest = (responseTime, isError) =>
  monitor.recordRequest(responseTime, isError);

export const getMetrics = () => monitor.getMetrics();

export const resetMetrics = () => monitor.reset();

export default monitor;
