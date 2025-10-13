import Joi from 'joi';

// User validation schemas
export const userSchema = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  handle: Joi.string().alphanum().min(3).max(30).required(),
  bio: Joi.string().max(500).optional().allow(''),
  email: Joi.string().email().required(),
});

export const updateUserSchema = Joi.object({
  name: Joi.string().min(1).max(100).optional(),
  handle: Joi.string().alphanum().min(3).max(30).optional(),
  bio: Joi.string().max(500).optional().allow(''),
  themePalette: Joi.object({
    name: Joi.string().required(),
    palette: Joi.array()
      .items(Joi.string().pattern(/^#[0-9A-F]{6}$/i))
      .length(4)
      .required(),
  }).optional(),
  buttonStyle: Joi.string()
    .valid(
      'rounded-md',
      'rounded-lg',
      'rounded-xl',
      'rounded-2xl',
      'rounded-3xl'
    )
    .optional(),
  qrCodeStyle: Joi.object({
    fgColor: Joi.string()
      .pattern(/^#[0-9A-F]{6}$/i)
      .optional(),
    bgColor: Joi.string()
      .pattern(/^#[0-9A-F]{6}$/i)
      .optional(),
    logo: Joi.string().uri().optional().allow(null),
  }).optional(),
});

// Link validation schemas
export const linkSchema = Joi.object({
  title: Joi.string().min(1).max(100).required(),
  url: Joi.string().uri().required(),
  description: Joi.string().max(500).optional().allow(''),
  isSocial: Joi.boolean().optional(),
  order: Joi.number().integer().min(0).optional(),
});

export const updateLinkSchema = Joi.object({
  title: Joi.string().min(1).max(100).optional(),
  url: Joi.string().uri().optional(),
  description: Joi.string().max(500).optional().allow(''),
  isSocial: Joi.boolean().optional(),
  order: Joi.number().integer().min(0).optional(),
  archived: Joi.boolean().optional(),
  startDate: Joi.date().iso().optional().allow(null),
  endDate: Joi.date().iso().optional().allow(null),
  isScheduled: Joi.boolean().optional(),
  geoTargeting: Joi.object({
    countries: Joi.array().items(Joi.string().length(2)).optional(),
    cities: Joi.array().items(Joi.string()).optional(),
  }).optional(),
  deviceTargeting: Joi.object({
    devices: Joi.array()
      .items(Joi.string().valid('mobile', 'desktop', 'tablet'))
      .optional(),
    browsers: Joi.array().items(Joi.string()).optional(),
  }).optional(),
  clickLimit: Joi.number().integer().min(1).optional().allow(null),
  isPasswordProtected: Joi.boolean().optional(),
  password: Joi.string().min(4).max(50).optional().allow(''),
});

// Analytics validation schemas
export const analyticsQuerySchema = Joi.object({
  filter: Joi.string()
    .valid('last_hour', 'last_24_hours', 'last_7_days', 'last_30_days')
    .optional(),
  handle: Joi.string().alphanum().min(3).max(30).optional(),
});

// AI Chat validation schemas
export const chatSchema = Joi.object({
  message: Joi.string().min(1).max(1000).required(),
  conversationHistory: Joi.array()
    .items(
      Joi.object({
        role: Joi.string().valid('user', 'assistant').required(),
        content: Joi.string().required(),
      })
    )
    .max(10)
    .optional(),
});

// QR Code validation schemas
export const qrCodeSchema = Joi.object({
  linkId: Joi.string().required(),
  options: Joi.object({
    fgColor: Joi.string()
      .pattern(/^#[0-9A-F]{6}$/i)
      .optional(),
    bgColor: Joi.string()
      .pattern(/^#[0-9A-F]{6}$/i)
      .optional(),
    size: Joi.number().integer().min(100).max(1000).optional(),
    logo: Joi.string().uri().optional().allow(null),
    errorCorrectionLevel: Joi.string().valid('L', 'M', 'Q', 'H').optional(),
  }).optional(),
});

// Common validation middleware
export const validateRequest = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errorMessage = error.details
        .map((detail) => detail.message)
        .join(', ');
      return res.status(400).json({
        error: 'Validation Error',
        message: errorMessage,
        details: error.details,
      });
    }

    req[property] = value;
    next();
  };
};
