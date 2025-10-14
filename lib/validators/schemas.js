import Joi from 'joi';

// Enhanced URL validation function to prevent open redirects and ensure safe URLs
const urlValidationOptions = {
  scheme: [/^https?$/, 'ftp'],
  domain: {
    allowUnicode: false,
    minDomainSegments: 2,
  },
  allowRelative: false,
  relativeOnly: false,
};

// Link validation schema
export const linkSchema = Joi.object({
  title: Joi.string().min(1).max(200).required().trim().messages({
    'string.empty': 'Link title is required',
    'string.min': 'Link title must be at least 1 character',
    'string.max': 'Link title cannot exceed 200 characters',
  }),
  url: Joi.string()
    .uri(urlValidationOptions)
    .required()
    .trim()
    .custom((value, helpers) => {
      // Additional security checks for URL
      try {
        const parsedUrl = new URL(value);

        // Prevent open redirect vulnerabilities
        const openRedirectPatterns = [
          /^javascript:/i,
          /^data:/i,
          /^vbscript:/i,
          /^file:/i,
          /^ftp:/i,
        ];

        const isDangerous = openRedirectPatterns.some((pattern) =>
          pattern.test(value)
        );

        if (isDangerous) {
          return helpers.error('string.uri', { value });
        }

        // Check for suspicious protocols or patterns
        if (
          parsedUrl.protocol.includes('javascript') ||
          parsedUrl.protocol.includes('data') ||
          parsedUrl.protocol.includes('vbscript')
        ) {
          return helpers.error('string.uri', { value });
        }

        return value;
      } catch (error) {
        return helpers.error('string.uri', { value });
      }
    })
    .messages({
      'string.empty': 'Link URL is required',
      'string.uri': 'Please provide a valid URL',
      'string.uri.custom': 'URL contains unsafe protocol or pattern',
    }),
  description: Joi.string().max(500).allow('').trim().optional(),
  order: Joi.number().integer().min(0).optional(),
  isSocial: Joi.boolean().optional(),
  archived: Joi.boolean().optional(),
  startDate: Joi.date().iso().optional(),
  endDate: Joi.date().iso().greater(Joi.ref('startDate')).optional().messages({
    'date.greater': 'End date must be after start date',
  }),
  isScheduled: Joi.boolean().optional(),
  clickLimit: Joi.number().integer().min(1).max(1000000).optional(), // Maximum reasonable limit
  isPasswordProtected: Joi.boolean().optional(),
  password: Joi.when('isPasswordProtected', {
    is: true,
    then: Joi.string()
      .min(8)
      .max(100)
      .required()
      .pattern(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/
      )
      .messages({
        'string.min': 'Password must be at least 8 characters',
        'string.max': 'Password cannot exceed 100 characters',
        'string.pattern.base':
          'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
        'string.empty': 'Password is required when protection is enabled',
      }),
    otherwise: Joi.string().allow('').max(100).optional(),
  }),
  tags: Joi.array()
    .items(Joi.string().max(30).trim())
    .max(10)
    .unique()
    .optional()
    .messages({
      'array.max': 'Maximum 10 tags allowed',
      'string.max': 'Each tag cannot exceed 30 characters',
    }),
  mediaType: Joi.string().valid('video', 'audio', 'image', 'embed').optional(),
  mediaThumbnail: Joi.string()
    .uri(urlValidationOptions)
    .allow('')
    .trim()
    .optional(),
  privateNotes: Joi.string().max(1000).allow('').trim().optional(),

  // Security additions
  geoTargeting: Joi.object({
    countries: Joi.array()
      .items(
        Joi.string()
          .length(2)
          .pattern(/^[A-Z]{2}$/)
      )
      .optional(),
    cities: Joi.array().items(Joi.string().max(100)).optional(),
  }).optional(),
  deviceTargeting: Joi.object({
    devices: Joi.array()
      .items(Joi.string().valid('mobile', 'desktop', 'tablet'))
      .optional(),
    browsers: Joi.array().items(Joi.string().max(50)).optional(),
  }).optional(),
});

// Link update schema (all fields optional)
export const linkUpdateSchema = Joi.object({
  title: Joi.string().min(1).max(200).optional(),
  url: Joi.string().uri().optional(),
  description: Joi.string().max(500).allow('').optional(),
  order: Joi.number().integer().min(0).optional(),
  isSocial: Joi.boolean().optional(),
  archived: Joi.boolean().optional(),
  startDate: Joi.date().iso().optional(),
  endDate: Joi.date().iso().optional(),
  isScheduled: Joi.boolean().optional(),
  clickLimit: Joi.number().integer().min(1).optional(),
  isPasswordProtected: Joi.boolean().optional(),
  password: Joi.string().min(4).allow('').optional(),
  tags: Joi.array().items(Joi.string()).max(10).optional(),
  mediaType: Joi.string()
    .valid('video', 'audio', 'image', 'embed')
    .allow(null)
    .optional(),
  mediaThumbnail: Joi.string().uri().allow('').optional(),
  privateNotes: Joi.string().max(1000).allow('').optional(),
});

// User profile schema
export const userProfileSchema = Joi.object({
  name: Joi.string()
    .min(2)
    .max(50)
    .trim()
    .optional()
    .pattern(/^[a-zA-Z0-9\s\-_.@]+$/)
    .messages({
      'string.min': 'Name must be at least 2 characters',
      'string.max': 'Name cannot exceed 50 characters',
      'string.pattern.base': 'Name contains invalid characters',
    }),
  bio: Joi.string().max(500).allow('').trim().optional(),
  image: Joi.string()
    .uri({
      scheme: ['http', 'https'],
    })
    .allow('')
    .trim()
    .optional()
    .messages({
      'string.uri': 'Please provide a valid image URL',
    }),
  handle: Joi.string()
    .alphanum()
    .min(3)
    .max(30)
    .lowercase()
    .regex(/^[a-z0-9]+$/)
    .optional()
    .messages({
      'string.alphanum': 'Handle must contain only letters and numbers',
      'string.min': 'Handle must be at least 3 characters',
      'string.max': 'Handle cannot exceed 30 characters',
      'string.pattern.name':
        'Handle can only contain lowercase letters and numbers',
    }),

  // Security additions
  customDomain: Joi.string()
    .hostname()
    .regex(/^[a-z0-9.-]+$/i) // Only allow valid domain characters
    .allow('')
    .optional()
    .messages({
      'string.hostname': 'Please provide a valid domain name',
      'string.pattern.name': 'Custom domain contains invalid characters',
    }),
});

// Theme customization schema
export const themeSchema = Joi.object({
  themePalette: Joi.object({
    name: Joi.string()
      .required()
      .trim()
      .max(50)
      .pattern(/^[a-zA-Z0-9\s\-_]+$/)
      .messages({
        'string.pattern.base': 'Theme name contains invalid characters',
        'string.max': 'Theme name cannot exceed 50 characters',
      }),
    palette: Joi.array()
      .items(Joi.string().pattern(/^#[0-9A-F]{6}$/i))
      .min(3)
      .max(6)
      .required()
      .messages({
        'string.pattern.base':
          'Invalid color format. Use hex colors like #FFFFFF',
        'array.min': 'Theme must have at least 3 colors',
        'array.max': 'Theme cannot have more than 6 colors',
      }),
  }).optional(),
  buttonStyle: Joi.string()
    .valid(
      'rounded-md',
      'rounded-lg',
      'rounded-full',
      'square',
      'pill',
      'outline',
      'ghost'
    )
    .optional(),
  linksLocation: Joi.string()
    .valid('top', 'bottom', 'left', 'right')
    .optional(),
  qrCodeStyle: Joi.object({
    fgColor: Joi.string()
      .pattern(/^#[0-9A-F]{6}$/i)
      .required(),
    bgColor: Joi.string()
      .pattern(/^#[0-9A-F]{6}$/i)
      .required(),
    logo: Joi.string()
      .uri({
        scheme: ['http', 'https'],
      })
      .allow(null)
      .optional(),
  }).optional(),
  customDomain: Joi.string()
    .hostname()
    .regex(/^[a-z0-9.-]+$/i) // Only allow valid domain characters
    .allow('')
    .optional()
    .messages({
      'string.hostname': 'Please provide a valid domain name',
      'string.pattern.name': 'Custom domain contains invalid characters',
    }),

  // Additional security validations
  cssOverride: Joi.string()
    .max(5000)
    .allow('')
    .trim()
    .pattern(/^[\w\s{}:;,.#\[\]@!"$%&'()*+\-\/<>=?^`|~[\]]+$/)
    .optional()
    .messages({
      'string.max': 'CSS override cannot exceed 5000 characters',
      'string.pattern.base': 'CSS contains potentially unsafe characters',
    }),
});

// Email capture schema
export const emailCaptureSchema = Joi.object({
  email: Joi.string().email().required().trim().lowercase().messages({
    'string.email': 'Please provide a valid email address',
    'string.empty': 'Email is required',
  }),
  name: Joi.string()
    .max(100)
    .trim()
    .pattern(/^[a-zA-Z0-9\s\-_.@]+$/)
    .optional()
    .messages({
      'string.pattern.base': 'Name contains invalid characters',
    }),
  source: Joi.string()
    .max(50)
    .trim()
    .pattern(/^[a-zA-Z0-9\s\-_.]+$/)
    .optional()
    .messages({
      'string.pattern.base': 'Source contains invalid characters',
    }),
  profileId: Joi.string().optional(),
});

// Category schema
export const categorySchema = Joi.object({
  name: Joi.string()
    .min(1)
    .max(50)
    .required()
    .trim()
    .pattern(/^[a-zA-Z0-9\s\-_!@#$%^&*()]+$/)
    .messages({
      'string.empty': 'Category name is required',
      'string.max': 'Category name cannot exceed 50 characters',
      'string.pattern.base': 'Category name contains invalid characters',
    }),
  icon: Joi.string()
    .max(5)
    .trim()
    .pattern(/^[\p{Emoji}\p{So}]$/u)
    .optional()
    .messages({
      'string.max': 'Icon cannot exceed 5 characters',
      'string.pattern.base': 'Icon must be a single emoji',
    }),
  color: Joi.string()
    .pattern(/^#[0-9A-F]{6}$/i)
    .optional()
    .messages({
      'string.pattern.base':
        'Invalid color format. Use hex colors like #FFFFFF',
    }),
  order: Joi.number().integer().min(0).max(10000).optional(),

  // Security additions
  description: Joi.string().max(200).allow('').trim().optional(),
  visibility: Joi.string().valid('public', 'private', 'shared').optional(),
});

// Analytics query schema
export const analyticsQuerySchema = Joi.object({
  startDate: Joi.date().iso().optional(),
  endDate: Joi.date().iso().optional(),
  linkId: Joi.string().optional(),
  groupBy: Joi.string().valid('day', 'week', 'month').optional(),
  limit: Joi.number().integer().min(1).max(100).optional().messages({
    'number.min': 'Limit must be at least 1',
    'number.max': 'Limit cannot exceed 100',
  }),
});

// QR Code generation schema
export const qrCodeSchema = Joi.object({
  url: Joi.string()
    .uri({
      scheme: [/^https?$/],
    })
    .required()
    .trim()
    .custom((value, helpers) => {
      // Additional security checks for URL
      try {
        const parsedUrl = new URL(value);

        // Prevent open redirect vulnerabilities
        const openRedirectPatterns = [
          /^javascript:/i,
          /^data:/i,
          /^vbscript:/i,
          /^file:/i,
        ];

        const isDangerous = openRedirectPatterns.some((pattern) =>
          pattern.test(value)
        );

        if (isDangerous) {
          return helpers.error('string.uri', { value });
        }

        return value;
      } catch (error) {
        return helpers.error('string.uri', { value });
      }
    })
    .messages({
      'string.uri': 'Please provide a valid URL for QR code',
      'string.empty': 'URL is required',
      'string.uri.custom': 'URL contains unsafe protocol or pattern',
    }),
  size: Joi.number().integer().min(100).max(1000).optional().messages({
    'number.min': 'QR code size must be at least 100px',
    'number.max': 'QR code size cannot exceed 1000px',
  }),
  fgColor: Joi.string()
    .pattern(/^#[0-9A-F]{6}$/i)
    .optional(),
  bgColor: Joi.string()
    .pattern(/^#[0-9A-F]{6}$/i)
    .optional(),
  logo: Joi.string()
    .uri({
      scheme: ['https'],
    })
    .optional(),
  style: Joi.string()
    .valid(
      'square',
      'dots',
      'rounded',
      'classy',
      'classy-rounded',
      'pixel',
      'rounded-dots',
      'classy-dots',
      'classy-rounded-dots'
    )
    .optional(),
  errorCorrectionLevel: Joi.string().valid('L', 'M', 'Q', 'H').optional(),

  // Additional security validations
  margin: Joi.number().integer().min(0).max(20).optional(),
  logoSize: Joi.number().integer().min(10).max(100).optional(),
  logoMargin: Joi.number().integer().min(0).max(20).optional(),
});

// Template application schema
export const applyTemplateSchema = Joi.object({
  templateId: Joi.string().required().messages({
    'string.empty': 'Template ID is required',
  }),
  keepExistingLinks: Joi.boolean().optional(),
});

// Chat schema for AI chat endpoint
export const chatSchema = Joi.object({
  message: Joi.string().min(1).max(1000).required().messages({
    'string.empty': 'Message is required',
    'string.max': 'Message cannot exceed 1000 characters',
  }),
  context: Joi.string()
    .valid('general', 'profile', 'links', 'analytics')
    .optional(),
  sessionId: Joi.string().optional(),
});

// Bulk operations schema
export const bulkOperationSchema = Joi.object({
  linkIds: Joi.array()
    .items(
      Joi.string()
        .max(50)
        .pattern(/^[a-zA-Z0-9_-]+$/)
    ) // Ensure IDs are valid
    .min(1)
    .max(20) // Reduce max to prevent excessive operations
    .required()
    .unique()
    .messages({
      'array.min': 'Select at least one link',
      'array.max': 'Cannot process more than 20 links at once',
      'array.unique': 'Duplicate link IDs are not allowed',
      'string.pattern.base': 'Invalid link ID format',
    }),
  operation: Joi.string()
    .valid('delete', 'archive', 'unarchive', 'duplicate', 'export', 'update')
    .required()
    .messages({
      'any.required': 'Operation type is required',
      'any.only': 'Invalid operation type',
    }),

  // Additional security validations for bulk operations
  updateData: Joi.when('operation', {
    is: 'update',
    then: Joi.object({
      title: Joi.string().min(1).max(200).trim().optional(),
      url: Joi.string().uri().trim().optional(),
      archived: Joi.boolean().optional(),
    }).optional(),
    otherwise: Joi.forbidden(),
  }),
});

// Export all schemas
const schemas = {
  linkSchema,
  linkUpdateSchema,
  userProfileSchema,
  themeSchema,
  emailCaptureSchema,
  categorySchema,
  analyticsQuerySchema,
  qrCodeSchema,
  applyTemplateSchema,
  chatSchema,
  bulkOperationSchema,
};

export default schemas;
