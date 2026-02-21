const Feedback = require("../models/Feedback.model")
const Booking = require("../models/Booking.model")

// @desc    Create feedback
// @route   POST /api/feedback
// @access  Private
exports.createFeedback = async (req, res, next) => {
  try {
    const { bookingId, rating, comment } = req.body

    // Check if booking exists and belongs to user
    const booking = await Booking.findById(bookingId)
    if (!booking || booking.user.toString() !== req.user.id) {
      return res.status(404).json({ success: false, message: "Booking not found" })
    }

    // Check if feedback already exists
    const existingFeedback = await Feedback.findOne({ booking: bookingId })
    if (existingFeedback) {
      return res.status(400).json({ success: false, message: "Feedback already submitted" })
    }

    const feedback = await Feedback.create({
      user: req.user.id,
      event: booking.event,
      booking: bookingId,
      rating,
      comment,
    })

    res.status(201).json({ success: true, data: feedback })
  } catch (error) {
    next(error)
  }
}

// @desc    Get event feedbacks
// @route   GET /api/feedback/event/:eventId
// @access  Public
exports.getEventFeedback = async (req, res, next) => {
  try {
    const feedbacks = await Feedback.find({ event: req.params.eventId })
      .populate("user", "name avatar")
      .sort({ createdAt: -1 })

    res.json({ success: true, data: feedbacks })
  } catch (error) {
    next(error)
  }
}

// @desc    Get all feedbacks (Admin)
// @route   GET /api/feedback
// @access  Private/Admin
exports.getAllFeedback = async (req, res, next) => {
  try {
    const feedbacks = await Feedback.find()
      .populate("user", "name email")
      .populate("event", "title")
      .sort({ createdAt: -1 })

    res.json({ success: true, data: feedbacks })
  } catch (error) {
    next(error)
  }
}
