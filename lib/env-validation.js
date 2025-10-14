/**
 * Environment Variable Validation
 * Validates all required environment variables on startup
 */

const requiredEnvVars = {
  // Database
  DATABASE_URL: {
    required: true,
    pattern: /^mongodb(\+srv)?:\/\/.+/,
    description: 'MongoDB connection string',
  },

  // NextAuth
  NEXTAUTH_URL: {
    required: true,
    pattern: /^https?:\/\/.+/,
    description: 'NextAuth URL for callbacks',
  },
  NEXTAUTH_SECRET: {
    required: true,
    minLength: 32,
    description: 'NextAuth secret for JWT signing',
  },

  // OAuth (optional but validated if present)
  GOOGLE_CLIENT_ID: {
    required: false,
    pattern: /^[\w-]+\.apps\.googleusercontent\.com$/,
    description: 'Google OAuth client ID',
  },
  GOOGLE_CLIENT_SECRET: {
    required: false,
    pattern: /^GOCSPX-[\w-]+$/,
    description: 'Google OAuth client secret',
  },
  GITHUB_CLIENT_ID: {
    required: false,
    minLength: 20,
    description: 'GitHub OAuth client ID',
  },
  GITHUB_CLIENT_SECRET: {
    required: false,
    minLength: 40,
    description: 'GitHub OAuth client secret',
  },

  // Supabase (optional)
  NEXT_PUBLIC_SUPABASE_URL: {
    required: false,
    pattern: /^https:\/\/[\w-]+\.supabase\.co$/,
    description: 'Supabase project URL',
  },
  NEXT_PUBLIC_SUPABASE_ANON_KEY: {
    required: false,
    minLength: 100,
    description: 'Supabase anonymous key',
  },

  // Application
  NODE_ENV: {
    required: true,
    values: ['development', 'test', 'production'],
    description: 'Node environment',
  },
  NEXT_PUBLIC_BASE_URL: {
    required: false,
    pattern: /^https?:\/\/.+/,
    description: 'Base URL for the application',
  },
};

class EnvValidationError extends Error {
  constructor(message, errors) {
    super(message);
    this.name = 'EnvValidationError';
    this.errors = errors;
  }
}

function validateEnv() {
  const errors = [];
  const warnings = [];

  // Check each required variable
  Object.entries(requiredEnvVars).forEach(([key, config]) => {
    const value = process.env[key];

    // Check if required variable is missing
    if (config.required && !value) {
      errors.push({
        variable: key,
        error: 'Missing required environment variable',
        description: config.description,
      });
      return;
    }

    // Skip validation if optional and not provided
    if (!config.required && !value) {
      return;
    }

    // Validate pattern
    if (config.pattern && !config.pattern.test(value)) {
      const errorMsg = config.required ? errors : warnings;
      errorMsg.push({
        variable: key,
        error: 'Invalid format',
        description: config.description,
        pattern: config.pattern.toString(),
      });
    }

    // Validate minimum length
    if (config.minLength && value.length < config.minLength) {
      const errorMsg = config.required ? errors : warnings;
      errorMsg.push({
        variable: key,
        error: `Value too short (minimum ${config.minLength} characters)`,
        description: config.description,
      });
    }

    // Validate allowed values
    if (config.values && !config.values.includes(value)) {
      const errorMsg = config.required ? errors : warnings;
      errorMsg.push({
        variable: key,
        error: `Invalid value. Must be one of: ${config.values.join(', ')}`,
        description: config.description,
        currentValue: value,
      });
    }
  });

  // Additional validation for related variables
  if (process.env.GOOGLE_CLIENT_ID && !process.env.GOOGLE_CLIENT_SECRET) {
    warnings.push({
      error: 'GOOGLE_CLIENT_ID is set but GOOGLE_CLIENT_SECRET is missing',
    });
  }

  if (process.env.GITHUB_CLIENT_ID && !process.env.GITHUB_CLIENT_SECRET) {
    warnings.push({
      error: 'GITHUB_CLIENT_ID is set but GITHUB_CLIENT_SECRET is missing',
    });
  }

  if (
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    warnings.push({
      error:
        'NEXT_PUBLIC_SUPABASE_URL is set but NEXT_PUBLIC_SUPABASE_ANON_KEY is missing',
    });
  }

  // Security warnings
  if (process.env.NODE_ENV === 'production') {
    if (
      !process.env.NEXTAUTH_SECRET ||
      process.env.NEXTAUTH_SECRET.length < 32
    ) {
      errors.push({
        error: 'NEXTAUTH_SECRET must be at least 32 characters in production',
        severity: 'critical',
      });
    }

    if (process.env.NEXTAUTH_URL?.startsWith('http://localhost')) {
      errors.push({
        error: 'NEXTAUTH_URL should not be localhost in production',
        severity: 'critical',
      });
    }
  }

  return { errors, warnings };
}

// Validate on startup
function validateOnStartup() {
  const { errors, warnings } = validateEnv();

  // Log warnings
  if (warnings.length > 0) {
    console.warn('\n⚠️  Environment Variable Warnings:');
    warnings.forEach((warning) => {
      console.warn(`  - ${warning.variable || 'Config'}: ${warning.error}`);
      if (warning.description) {
        console.warn(`    Description: ${warning.description}`);
      }
    });
  }

  // Throw error if critical variables are missing
  if (errors.length > 0) {
    console.error('\n❌ Environment Variable Errors:');
    errors.forEach((error) => {
      console.error(`  - ${error.variable || 'Config'}: ${error.error}`);
      if (error.description) {
        console.error(`    Description: ${error.description}`);
      }
    });

    if (process.env.NODE_ENV === 'production') {
      throw new EnvValidationError(
        'Critical environment variables are missing or invalid. Cannot start application.',
        errors
      );
    } else {
      console.error(
        '\n⚠️  Application running with missing environment variables (development mode)'
      );
    }
  }

  // Log success if all validations pass
  if (errors.length === 0 && warnings.length === 0) {
    console.log('✅ All environment variables validated successfully');
  }
}

module.exports = {
  validateEnv,
  validateOnStartup,
  EnvValidationError,
};
