/**
 * Application Startup Script
 * Runs validation checks before starting the application
 */

const { validateOnStartup } = require('./env-validation');

// Run environment validation
console.log('🚀 Starting NIAGALINKS...\n');

try {
  // Validate environment variables
  validateOnStartup();

  // Add more startup checks here if needed
  // - Database connection check
  // - Required directories check
  // - File permissions check

  console.log('\n✅ Startup checks completed successfully\n');
} catch (error) {
  console.error('\n❌ Startup validation failed:', error.message);
  if (process.env.NODE_ENV === 'production') {
    process.exit(1);
  }
}

module.exports = {};
