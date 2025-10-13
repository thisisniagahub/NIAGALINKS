import { db } from '@/lib/db';
import logger from '@/lib/logger';
import { getMetrics } from '@/lib/monitoring/performance';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({
      success: false,
      error: 'Method not allowed',
    });
  }

  const healthCheck = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
    version: process.env.npm_package_version || '1.0.0',
    checks: {},
  };

  try {
    // Database check - MongoDB compatible
    const dbStart = Date.now();
    await db.user.findFirst(); // Simple MongoDB query to check connection
    const dbTime = Date.now() - dbStart;

    healthCheck.checks.database = {
      status: 'ok',
      responseTime: `${dbTime}ms`,
    };
  } catch (error) {
    logger.error({
      message: 'Database health check failed',
      error: error.message,
    });

    healthCheck.status = 'error';
    healthCheck.checks.database = {
      status: 'error',
      error: error.message,
    };
  }

  // Memory usage
  const memoryUsage = process.memoryUsage();
  healthCheck.checks.memory = {
    status: 'ok',
    used: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)}MB`,
    total: `${Math.round(memoryUsage.heapTotal / 1024 / 1024)}MB`,
    external: `${Math.round(memoryUsage.external / 1024 / 1024)}MB`,
  };

  // Performance metrics
  const performanceMetrics = getMetrics();
  healthCheck.checks.performance = {
    status: 'ok',
    metrics: performanceMetrics,
  };

  // Environment variables check
  const requiredEnvVars = ['DATABASE_URL', 'NEXTAUTH_SECRET', 'NEXTAUTH_URL'];

  const missingEnvVars = requiredEnvVars.filter(
    (envVar) => !process.env[envVar]
  );

  if (missingEnvVars.length > 0) {
    healthCheck.status = 'warning';
    healthCheck.checks.environment = {
      status: 'warning',
      missing: missingEnvVars,
    };
  } else {
    healthCheck.checks.environment = {
      status: 'ok',
    };
  }

  const statusCode =
    healthCheck.status === 'ok'
      ? 200
      : healthCheck.status === 'warning'
      ? 200
      : 503;

  res.status(statusCode).json(healthCheck);
}
