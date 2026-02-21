const { body, param, query, validationResult } = require("express-validator")

// Validation error handler
exports.validate = (req, res, next) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    })
  }
  next()
}

// User validation rules
exports.registerValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
]

exports.loginValidation = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").notEmpty().withMessage("Password is required"),
]

// Event validation rules
exports.createEventValidation = [
  body("title").trim().notEmpty().withMessage("Event title is required"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("date").isISO8601().withMessage("Valid date is required"),
  body("venue").notEmpty().withMessage("Venue is required"),
  body("tickets").isArray({ min: 1 }).withMessage("At least one ticket type is required"),
]

// Booking validation rules
exports.createBookingValidation = [
  body("eventId").notEmpty().withMessage("Event ID is required"),
  body("tickets").isArray({ min: 1 }).withMessage("At least one ticket is required"),
]
