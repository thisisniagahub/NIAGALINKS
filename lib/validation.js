import Joi from 'joi';

// User validation schemas
export const userUpdateSchema = Joi.object({
  username: Joi.string().min(2).max(50).optional(),
  bio: Joi.string().max(500).allow('').optional(),
  image: Joi.string().uri().allow('').optional(),
  handle: Joi.string()
    .alphanum()
    .min(3)
    .max(30)
    .lowercase()
    .optional()
    .messages({
      'string.alphanum': 'Handle must contain only letters and numbers',
      'string.min': 'Handle must be at least 3 characters',
      'string.max': 'Handle cannot exceed 30 characters',
    }),
});

// Link validation schemas
export const linkSchema = Joi.object({
  title: Joi.string().min(1).max(200).required(),
  url: Joi.string().uri().required(),
  description: Joi.string().max(500).allow('').optional(),
  order: Joi.number().integer().min(0).optional(),
  isSocial: Joi.boolean().optional(),
  archived: Joi.boolean().optional(),
  startDate: Joi.date().iso().optional(),
  endDate: Joi.date().iso().greater(Joi.ref('startDate')).optional(),
  isScheduled: Joi.boolean().optional(),
  clickLimit: Joi.number().integer().min(1).optional(),
  isPasswordProtected: Joi.boolean().optional(),
  password: Joi.when('isPasswordProtected', {
    is: true,
    then: Joi.string().min(4).required(),
    otherwise: Joi.string().allow('').optional(),
  }),
  tags: Joi.array().items(Joi.string()).max(10).optional(),
  mediaType: Joi.string().valid('video', 'audio', 'image', 'embed').optional(),
  mediaThumbnail: Joi.string().uri().allow('').optional(),
  privateNotes: Joi.string().max(1000).allow('').optional(),
});

// Customize validation schemas
export const customizeSchema = Joi.object({
  themePalette: Joi.object({
    name: Joi.string().required(),
    palette: Joi.array()
      .items(Joi.string().pattern(/^#[0-9A-F]{6}$/i))
      .min(3)
      .max(6)
      .required(),
  }).optional(),
  buttonStyle: Joi.string()
    .valid('rounded-md', 'rounded-lg', 'rounded-full', 'square')
    .optional(),
  linksLocation: Joi.string().valid('top', 'bottom').optional(),
  qrCodeStyle: Joi.object({
    fgColor: Joi.string()
      .pattern(/^#[0-9A-F]{6}$/i)
      .required(),
    bgColor: Joi.string()
      .pattern(/^#[0-9A-F]{6}$/i)
      .required(),
    logo: Joi.string().uri().allow(null).optional(),
  }).optional(),
  customDomain: Joi.string().hostname().allow('').optional(),
});

// Email capture validation
export const emailCaptureSchema = Joi.object({
  email: Joi.string().email().required(),
  name: Joi.string().max(100).optional(),
  source: Joi.string().max(50).optional(),
});

// Category validation
export const categorySchema = Joi.object({
  name: Joi.string().min(1).max(50).required(),
  icon: Joi.string().max(50).optional(),
  color: Joi.string()
    .pattern(/^#[0-9A-F]{6}$/i)
    .optional(),
  order: Joi.number().integer().min(0).optional(),
});

// Template application validation
export const applyTemplateSchema = Joi.object({
  templateId: Joi.string().required(),
  keepExistingLinks: Joi.boolean().optional(),
});

// Analytics query validation
export const analyticsQuerySchema = Joi.object({
  startDate: Joi.date().iso().optional(),
  endDate: Joi.date().iso().optional(),
  linkId: Joi.string().optional(),
  groupBy: Joi.string().valid('day', 'week', 'month').optional(),
  limit: Joi.number().integer().min(1).max(100).optional(),
});

// QR Code generation validation
export const qrCodeSchema = Joi.object({
  url: Joi.string().uri().required(),
  size: Joi.number().integer().min(100).max(1000).optional(),
  fgColor: Joi.string()
    .pattern(/^#[0-9A-F]{6}$/i)
    .optional(),
  bgColor: Joi.string()
    .pattern(/^#[0-9A-F]{6}$/i)
    .optional(),
  logo: Joi.string().uri().optional(),
  style: Joi.string().valid('square', 'dots', 'rounded').optional(),
  errorCorrectionLevel: Joi.string().valid('L', 'M', 'Q', 'H').optional(),
});

// Validation helper function
export function validateRequest(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errors = error.details.map((detail) => ({
        field: detail.path.join('.'),
        message: detail.message,
      }));

      return res.status(400).json({
        error: 'Validation failed',
        details: errors,
      });
    }

    req.validatedBody = value;
    if (next) next();
  };
}

// Async validation wrapper for use in API routes
export function validate(schema, data) {
  const { error, value } = schema.validate(data, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const errors = error.details.map((detail) => ({
      field: detail.path.join('.'),
      message: detail.message,
    }));

    throw {
      status: 400,
      message: 'Validation failed',
      details: errors,
    };
  }

  return value;
}
