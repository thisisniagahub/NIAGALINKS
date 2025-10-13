import logger from '../logger.js';

class PerformanceMonitor {
  constructor() {
    this.metrics = new Map();
    this.startTimes = new Map();
  }

  startTimer(operation) {
    this.startTimes.set(operation, Date.now());
  }

  endTimer(operation) {
    const startTime = this.startTimes.get(operation);
    if (!startTime) {
      logger.warn(`No start time found for operation: ${operation}`);
      return null;
    }

    const duration = Date.now() - startTime;
    this.startTimes.delete(operation);

    // Store metric
    if (!this.metrics.has(operation)) {
      this.metrics.set(operation, []);
    }

    const operationMetrics = this.metrics.get(operation);
    operationMetrics.push(duration);

    // Keep only last 100 measurements
    if (operationMetrics.length > 100) {
      operationMetrics.shift();
    }

    logger.info({
      message: 'Performance metric',
      operation,
      duration: `${duration}ms`,
      timestamp: new Date().toISOString(),
    });

    return duration;
  }

  getAverageTime(operation) {
    const metrics = this.metrics.get(operation);
    if (!metrics || metrics.length === 0) {
      return 0;
    }

    return metrics.reduce((sum, time) => sum + time, 0) / metrics.length;
  }

  getMetrics() {
    const result = {};
    for (const [operation, times] of this.metrics) {
      result[operation] = {
        count: times.length,
        average: this.getAverageTime(operation),
        min: Math.min(...times),
        max: Math.max(...times),
        last: times[times.length - 1],
      };
    }
    return result;
  }

  // Middleware for API routes
  middleware(operation) {
    return (req, res, next) => {
      this.startTimer(operation);

      const originalSend = res.send;
      res.send = function (data) {
        performanceMonitor.endTimer(operation);
        return originalSend.call(this, data);
      };

      if (next) next();
    };
  }
}

// Singleton instance
const performanceMonitor = new PerformanceMonitor();

// Export middleware factory
export const performanceMiddleware = (operation) => {
  return performanceMonitor.middleware(operation);
};

// Export utility functions
export const startTimer = (operation) =>
  performanceMonitor.startTimer(operation);
export const endTimer = (operation) => performanceMonitor.endTimer(operation);
export const getMetrics = () => performanceMonitor.getMetrics();

export default performanceMonitor;
