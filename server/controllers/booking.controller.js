const Booking = require("../models/Booking.model")
const Event = require("../models/Event.model")
const { generateQRCode } = require("../utils/qrcode")
const { processPayment } = require("../utils/payment")
const { sendEmail } = require("../utils/email")

// @desc    Create booking
// @route   POST /api/bookings
// @access  Private
exports.createBooking = async (req, res, next) => {
  try {
    const { eventId, seats, paymentMethod, promoCode } = req.body

    // Get event
    const event = await Event.findById(eventId)
    if (!event) {
      return res.status(404).json({ success: false, message: "Event not found" })
    }

    // Check seat availability
    const unavailableSeats = []
    let totalAmount = 0

    for (const seat of seats) {
      const section = event.seatingLayout.sections.find((s) => s.name === seat.section)
      if (!section) {
        return res.status(400).json({ success: false, message: `Section ${seat.section} not found` })
      }

      const seatObj = section.seats.find((s) => s.number === seat.seatNumber)
      if (!seatObj || seatObj.status !== "available") {
        unavailableSeats.push(`${seat.section}-${seat.seatNumber}`)
      } else {
        totalAmount += section.price
      }
    }

    if (unavailableSeats.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Some seats are not available",
        unavailableSeats,
      })
    }

    // Calculate total with taxes
    const taxes = totalAmount * 0.18 // 18% GST
    const convenienceFee = seats.length * 50
    const grandTotal = totalAmount + taxes + convenienceFee

    // Process payment
    const paymentResult = await processPayment({
      amount: grandTotal,
      method: paymentMethod,
      userId: req.user.id,
    })

    if (!paymentResult.success) {
      return res.status(400).json({ success: false, message: "Payment failed" })
    }

    // Create booking
    const booking = await Booking.create({
      user: req.user.id,
      event: eventId,
      seats: seats.map((s) => ({
        section: s.section,
        seatNumber: s.seatNumber,
        price: event.seatingLayout.sections.find((sec) => sec.name === s.section).price,
      })),
      payment: {
        method: paymentMethod,
        transactionId: paymentResult.transactionId,
        amount: grandTotal,
        status: "completed",
      },
      pricing: {
        subtotal: totalAmount,
        taxes,
        convenienceFee,
        total: grandTotal,
      },
    })

    // Update seat status
    for (const seat of seats) {
      const section = event.seatingLayout.sections.find((s) => s.name === seat.section)
      const seatObj = section.seats.find((s) => s.number === seat.seatNumber)
      seatObj.status = "booked"
      seatObj.bookedBy = req.user.id
    }
    await event.save()

    // Generate QR code
    const qrCode = await generateQRCode(booking._id.toString())
    booking.qrCode = qrCode
    await booking.save()

    // Send confirmation email
    await sendEmail({
      to: req.user.email,
      subject: "Booking Confirmation - LocaLink",
      html: `<h2>Booking Confirmed!</h2><p>Your booking for ${event.title} is confirmed.</p><p>Booking ID: ${booking._id}</p>`,
    })

    // Populate and return
    await booking.populate("event", "title date venue images")

    res.status(201).json({ success: true, data: booking })
  } catch (error) {
    next(error)
  }
}

// @desc    Get user bookings
// @route   GET /api/bookings/my-bookings
// @access  Private
exports.getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate("event", "title date venue images")
      .sort({ createdAt: -1 })

    res.json({ success: true, data: bookings })
  } catch (error) {
    next(error)
  }
}

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
exports.getBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("event", "title date venue images")
      .populate("user", "name email phone")

    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" })
    }

    // Check ownership
    if (booking.user._id.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized" })
    }

    res.json({ success: true, data: booking })
  } catch (error) {
    next(error)
  }
}

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
exports.cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)

    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" })
    }

    // Check ownership
    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: "Not authorized" })
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({ success: false, message: "Booking already cancelled" })
    }

    // Check cancellation policy (24 hours before event)
    const event = await Event.findById(booking.event)
    const hoursDiff = (event.date - new Date()) / (1000 * 60 * 60)

    if (hoursDiff < 24) {
      return res.status(400).json({
        success: false,
        message: "Cannot cancel booking less than 24 hours before event",
      })
    }

    booking.status = "cancelled"
    booking.payment.status = "refunded"
    await booking.save()

    // Free up seats
    for (const seat of booking.seats) {
      const section = event.seatingLayout.sections.find((s) => s.name === seat.section)
      const seatObj = section.seats.find((s) => s.number === seat.seatNumber)
      seatObj.status = "available"
      seatObj.bookedBy = null
    }
    await event.save()

    res.json({ success: true, data: booking })
  } catch (error) {
    next(error)
  }
}

// @desc    Get all bookings (Admin)
// @route   GET /api/bookings
// @access  Private/Admin
exports.getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("event", "title date")
      .sort({ createdAt: -1 })

    res.json({ success: true, data: bookings })
  } catch (error) {
    next(error)
  }
}
