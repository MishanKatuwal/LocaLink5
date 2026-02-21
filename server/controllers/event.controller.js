const Event = require("../models/Event.model")
const Artist = require("../models/Artist.model")
const Venue = require("../models/Venue.model")
const { uploadToCloudinary } = require("../utils/upload")

// @desc    Get all events
// @route   GET /api/events
// @access  Public
exports.getEvents = async (req, res, next) => {
  try {
    const { search, genre, city, minPrice, maxPrice, startDate, endDate, sort, page = 1, limit = 12 } = req.query

    const query = { status: "published" }

    // Search
    if (search) {
      query.$or = [{ title: { $regex: search, $options: "i" } }, { description: { $regex: search, $options: "i" } }]
    }

    // Filters
    if (genre) query.genre = genre
    if (city) query["venue.city"] = city
    if (minPrice || maxPrice) {
      query.pricing = {}
      if (minPrice) query["pricing.minPrice"] = { $gte: Number(minPrice) }
      if (maxPrice) query["pricing.maxPrice"] = { $lte: Number(maxPrice) }
    }
    if (startDate || endDate) {
      query.date = {}
      if (startDate) query.date.$gte = new Date(startDate)
      if (endDate) query.date.$lte = new Date(endDate)
    }

    // Sort
    let sortOption = { createdAt: -1 }
    if (sort === "date") sortOption = { date: 1 }
    if (sort === "price-low") sortOption = { "pricing.minPrice": 1 }
    if (sort === "price-high") sortOption = { "pricing.minPrice": -1 }
    if (sort === "popular") sortOption = { "stats.totalBookings": -1 }

    const skip = (page - 1) * limit

    const events = await Event.find(query)
      .populate("artists", "name role avatar")
      .populate("venue", "name city address")
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit))

    const total = await Event.countDocuments(query)

    res.json({
      success: true,
      data: events,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
exports.getEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate("artists", "name role avatar bio socialMedia")
      .populate("venue", "name city address coordinates capacity facilities")
      .populate("organizer", "name email phone")

    if (!event) {
      return res.status(404).json({ success: false, message: "Event not found" })
    }

    res.json({ success: true, data: event })
  } catch (error) {
    next(error)
  }
}

// @desc    Create event
// @route   POST /api/events
// @access  Private/Admin/Organizer
exports.createEvent = async (req, res, next) => {
  try {
    req.body.organizer = req.user.id

    // Handle image upload
    if (req.file) {
      const imageUrl = await uploadToCloudinary(req.file)
      req.body.images = [imageUrl]
    }

    const event = await Event.create(req.body)

    res.status(201).json({ success: true, data: event })
  } catch (error) {
    next(error)
  }
}

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private/Admin/Organizer
exports.updateEvent = async (req, res, next) => {
  try {
    let event = await Event.findById(req.params.id)

    if (!event) {
      return res.status(404).json({ success: false, message: "Event not found" })
    }

    // Check ownership
    if (event.organizer.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized" })
    }

    // Handle image upload
    if (req.file) {
      const imageUrl = await uploadToCloudinary(req.file)
      req.body.images = [imageUrl, ...(event.images || [])]
    }

    event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })

    res.json({ success: true, data: event })
  } catch (error) {
    next(error)
  }
}

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private/Admin/Organizer
exports.deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id)

    if (!event) {
      return res.status(404).json({ success: false, message: "Event not found" })
    }

    // Check ownership
    if (event.organizer.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized" })
    }

    await event.deleteOne()

    res.json({ success: true, data: {} })
  } catch (error) {
    next(error)
  }
}

// @desc    Get seat availability
// @route   GET /api/events/:id/seats
// @access  Public
exports.getSeatAvailability = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id)

    if (!event) {
      return res.status(404).json({ success: false, message: "Event not found" })
    }

    res.json({ success: true, data: event.seatingLayout })
  } catch (error) {
    next(error)
  }
}
