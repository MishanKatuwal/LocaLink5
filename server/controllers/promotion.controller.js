const Promotion = require("../models/Promotion.model")

// @desc    Validate promo code
// @route   POST /api/promotions/validate
// @access  Public
exports.validatePromoCode = async (req, res, next) => {
  try {
    const { code, eventId } = req.body

    const promotion = await Promotion.findOne({
      code: code.toUpperCase(),
      isActive: true,
      startDate: { $lte: new Date() },
      endDate: { $gte: new Date() },
    })

    if (!promotion) {
      return res.status(404).json({ success: false, message: "Invalid or expired promo code" })
    }

    // Check usage limit
    if (promotion.usageCount >= promotion.maxUsage) {
      return res.status(400).json({ success: false, message: "Promo code usage limit reached" })
    }

    // Check applicable events
    if (promotion.applicableEvents.length > 0 && !promotion.applicableEvents.includes(eventId)) {
      return res.status(400).json({ success: false, message: "Promo code not valid for this event" })
    }

    res.json({ success: true, data: promotion })
  } catch (error) {
    next(error)
  }
}

// @desc    Get all promotions
// @route   GET /api/promotions
// @access  Private/Admin/Organizer
exports.getPromotions = async (req, res, next) => {
  try {
    const promotions = await Promotion.find().sort({ createdAt: -1 })
    res.json({ success: true, data: promotions })
  } catch (error) {
    next(error)
  }
}

// @desc    Create promotion
// @route   POST /api/promotions
// @access  Private/Admin/Organizer
exports.createPromotion = async (req, res, next) => {
  try {
    const promotion = await Promotion.create(req.body)
    res.status(201).json({ success: true, data: promotion })
  } catch (error) {
    next(error)
  }
}

// @desc    Update promotion
// @route   PUT /api/promotions/:id
// @access  Private/Admin/Organizer
exports.updatePromotion = async (req, res, next) => {
  try {
    const promotion = await Promotion.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })

    if (!promotion) {
      return res.status(404).json({ success: false, message: "Promotion not found" })
    }

    res.json({ success: true, data: promotion })
  } catch (error) {
    next(error)
  }
}

// @desc    Delete promotion
// @route   DELETE /api/promotions/:id
// @access  Private/Admin
exports.deletePromotion = async (req, res, next) => {
  try {
    const promotion = await Promotion.findById(req.params.id)

    if (!promotion) {
      return res.status(404).json({ success: false, message: "Promotion not found" })
    }

    await promotion.deleteOne()

    res.json({ success: true, data: {} })
  } catch (error) {
    next(error)
  }
}
