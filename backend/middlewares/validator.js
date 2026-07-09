const { body, validationResult } = require('express-validator');

/**
 * Validator middleware for vehicle parking inputs
 */
const validatePark = [
  body('vehicleNumber')
    .trim()
    .notEmpty()
    .withMessage('Vehicle number is required')
    .isLength({ min: 4, max: 15 })
    .withMessage('Vehicle number must be between 4 and 15 characters')
    .matches(/^[a-zA-Z0-9\s-]+$/)
    .withMessage('Vehicle number must be alphanumeric (spaces and hyphens allowed)'),
  body('vehicleType')
    .trim()
    .notEmpty()
    .withMessage('Vehicle type is required')
    .isIn(['bike', 'car', 'truck'])
    .withMessage('Vehicle type must be bike, car, or truck'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array().map((e) => e.msg),
        timestamp: new Date()
      });
    }
    next();
  }
];

/**
 * Validator middleware for vehicle exit inputs
 */
const validateExit = [
  body().custom((value, { req }) => {
    if (!req.body.ticketId && !req.body.vehicleNumber) {
      throw new Error('Either ticketId or vehicleNumber is required');
    }
    return true;
  }),
  body('ticketId')
    .optional()
    .trim()
    .matches(/^TKT-\d+$/i)
    .withMessage('Invalid Ticket ID format. Expected TKT-XXXX'),
  body('vehicleNumber')
    .optional()
    .trim()
    .isLength({ min: 4, max: 15 })
    .withMessage('Vehicle number must be between 4 and 15 characters'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array().map((e) => e.msg),
        timestamp: new Date()
      });
    }
    next();
  }
];

module.exports = {
  validatePark,
  validateExit
};
