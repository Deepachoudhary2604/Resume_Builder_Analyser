import { body, validationResult } from 'express-validator';

export const validateRegister = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  },
];

export const validateLogin = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  },
];

export const validateAts = [
  body('resumeText').notEmpty().withMessage('resumeText is required'),
  body('jobDescription').notEmpty().withMessage('jobDescription is required'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  },
];

export const validateCreateResume = [
  body('title').optional().isString().withMessage('Title must be a string'),
  body('template').optional().isString().withMessage('Template must be a string'),
  body('accent_color').optional().matches(/^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/).withMessage('accent_color must be a valid hex color'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  },
];

export const validateUpdateResume = [
  body('title').optional().isString().withMessage('Title must be a string'),
  body('template').optional().isString().withMessage('Template must be a string'),
  body('accent_color').optional().matches(/^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/).withMessage('accent_color must be a valid hex color'),
  body('public').optional().isBoolean().withMessage('public must be boolean'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  },
];

export const validateResumeId = [
  body(), // noop to ensure middleware runs in correct place when used
  (req, res, next) => {
    const { resumeId } = req.params;
    // simple validation for ObjectId length
    if (resumeId && !/^[0-9a-fA-F]{24}$/.test(resumeId)) {
      return res.status(400).json({ errors: [{ msg: 'Invalid resumeId' }] });
    }
    next();
  }
];

export default {};
