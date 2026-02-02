const { body, param, validationResult } = require('express-validator');

const shortenValidations = [
  body('url')
    .trim()
    .notEmpty()
    .withMessage('URL is required')
    .isURL({ require_protocol: true })
    .withMessage('URL must be valid (include http:// or https://)'),
  body('customSlug')
    .optional()
    .trim()
    .isLength({ min: 2, max: 32 })
    .withMessage('Custom slug must be 2-32 characters')
    .matches(/^[a-zA-Z0-9_-]+$/)
    .withMessage('Custom slug can only contain letters, numbers, hyphens, and underscores'),
];

const slugParamValidation = [
  param('slug')
    .trim()
    .notEmpty()
    .withMessage('Slug is required')
    .matches(/^[a-zA-Z0-9_-]+$/)
    .withMessage('Invalid slug format'),
];

function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
}

module.exports = {
  shortenValidations,
  slugParamValidation,
  handleValidationErrors,
};
