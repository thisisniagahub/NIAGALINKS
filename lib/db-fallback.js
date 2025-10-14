/**
 * Database Fallback Handler
 * Provides fallback when MongoDB is not available
 */

const { PrismaClient } = require('@prisma/client');

let db;
let isConnected = false;
let connectionError = null;

// Try to initialize Prisma client
try {
  db = new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  });

  // Test connection on initialization
  if (
    process.env.DATABASE_URL &&
    process.env.DATABASE_URL.includes('mongodb')
  ) {
    db.$connect()
      .then(() => {
        isConnected = true;
        console.log('✅ Database connected successfully');
      })
      .catch((error) => {
        isConnected = false;
        connectionError = error.message;
        console.warn('⚠️ Database connection failed, running in limited mode');
      });
  }
} catch (error) {
  console.warn('⚠️ Database initialization failed:', error.message);
  connectionError = error.message;

  // Create mock db object for development without database
  db = {
    user: {
      findFirst: async () => null,
      findUnique: async () => null,
      findMany: async () => [],
      create: async (data) => ({ id: 'mock-id', ...data }),
      update: async (data) => ({ id: 'mock-id', ...data }),
      delete: async () => ({ id: 'mock-id' }),
      count: async () => 0,
    },
    link: {
      findFirst: async () => null,
      findUnique: async () => null,
      findMany: async () => [],
      create: async (data) => ({ id: 'mock-id', ...data }),
      update: async (data) => ({ id: 'mock-id', ...data }),
      delete: async () => ({ id: 'mock-id' }),
      count: async () => 0,
    },
    clickEvent: {
      findMany: async () => [],
      create: async (data) => ({ id: 'mock-id', ...data }),
    },
    account: {
      findFirst: async () => null,
      findUnique: async () => null,
    },
    $connect: async () => Promise.resolve(),
    $disconnect: async () => Promise.resolve(),
  };
}

// Export database status
const getDatabaseStatus = () => ({
  isConnected,
  connectionError,
  mode: isConnected ? 'production' : 'mock',
});

module.exports = { db, getDatabaseStatus };
