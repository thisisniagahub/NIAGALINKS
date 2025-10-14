const { PrismaClient } = require('@prisma/client');

let prisma;
let isConnected = false;

// Initialize Prisma client with error handling
try {
  if (process.env.NODE_ENV === 'production') {
    prisma = new PrismaClient();
  } else {
    if (!global.prisma) {
      global.prisma = new PrismaClient();
    }
    prisma = global.prisma;
  }

  // Test connection
  if (process.env.DATABASE_URL) {
    prisma
      .$connect()
      .then(() => {
        isConnected = true;
        console.log('✅ Database connected');
      })
      .catch((error) => {
        console.warn('⚠️ Database connection failed:', error.message);
        console.warn('Running in mock mode - data will not persist');
      });
  }
} catch (error) {
  console.warn('⚠️ Prisma initialization failed:', error.message);

  // Create mock prisma for development without database
  prisma = {
    user: {
      findFirst: async () => null,
      findUnique: async () => null,
      findMany: async () => [],
      create: async (data) => ({ id: 'mock-' + Date.now(), ...data.data }),
      update: async (data) => ({ id: 'mock-' + Date.now(), ...data.data }),
      delete: async () => ({ id: 'mock-' + Date.now() }),
      count: async () => 0,
    },
    link: {
      findFirst: async () => null,
      findUnique: async () => null,
      findMany: async () => [],
      create: async (data) => ({ id: 'mock-' + Date.now(), ...data.data }),
      update: async (data) => ({ id: 'mock-' + Date.now(), ...data.data }),
      delete: async () => ({ id: 'mock-' + Date.now() }),
      count: async () => 0,
    },
    clickEvent: {
      findMany: async () => [],
      create: async (data) => ({ id: 'mock-' + Date.now(), ...data.data }),
    },
    account: {
      findFirst: async () => null,
      findUnique: async () => null,
    },
    $connect: async () => Promise.resolve(),
    $disconnect: async () => Promise.resolve(),
  };
}

// Export both named exports for compatibility
module.exports = {
  prisma,
  db: prisma, // Alias for backward compatibility
  isConnected,
};
