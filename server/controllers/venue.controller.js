const Venue = require("../models/Venue.model")

// @desc    Get all venues
// @route   GET /api/venues
// @access  Public
exports.getVenues = async (req, res, next) => {
  try {
    const { city, search } = req.query
    const query = {}

    if (city) query.city = city
    if (search) {
      query.$or = [{ name: { $regex: search, $options: "i" } }, { address: { $regex: search, $options: "i" } }]
    }

    const venues = await Venue.find(query).sort({ name: 1 })

    res.json({ success: true, data: venues })
  } catch (error) {
    next(error)
  }
}

// @desc    Get single venue
// @route   GET /api/venues/:id
// @access  Public
exports.getVenue = async (req, res, next) => {
  try {
    const venue = await Venue.findById(req.params.id)

    if (!venue) {
      return res.status(404).json({ success: false, message: "Venue not found" })
    }

    res.json({ success: true, data: venue })
  } catch (error) {
    next(error)
  }
}

// @desc    Create venue
// @route   POST /api/venues
// @access  Private/Admin/Organizer
exports.createVenue = async (req, res, next) => {
  try {
    const venue = await Venue.create(req.body)
    res.status(201).json({ success: true, data: venue })
  } catch (error) {
    next(error)
  }
}

// @desc    Update venue
// @route   PUT /api/venues/:id
// @access  Private/Admin/Organizer
exports.updateVenue = async (req, res, next) => {
  try {
    const venue = await Venue.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })

    if (!venue) {
      return res.status(404).json({ success: false, message: "Venue not found" })
    }

    res.json({ success: true, data: venue })
  } catch (error) {
    next(error)
  }
}

// @desc    Delete venue
// @route   DELETE /api/venues/:id
// @access  Private/Admin
exports.deleteVenue = async (req, res, next) => {
  try {
    const venue = await Venue.findById(req.params.id)

    if (!venue) {
      return res.status(404).json({ success: false, message: "Venue not found" })
    }

    await venue.deleteOne()

    res.json({ success: true, data: {} })
  } catch (error) {
    next(error)
  }
}
