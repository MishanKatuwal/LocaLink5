const Artist = require("../models/Artist.model")
const { uploadToCloudinary } = require("../utils/upload")

// @desc    Get all artists
// @route   GET /api/artists
// @access  Public
exports.getArtists = async (req, res, next) => {
  try {
    const { search, genre, sort } = req.query
    const query = {}

    if (search) {
      query.$or = [{ name: { $regex: search, $options: "i" } }, { bio: { $regex: search, $options: "i" } }]
    }

    if (genre) {
      query.genres = genre
    }

    let sortOption = { createdAt: -1 }
    if (sort === "name") sortOption = { name: 1 }
    if (sort === "popular") sortOption = { "stats.totalEvents": -1 }

    const artists = await Artist.find(query).sort(sortOption)

    res.json({ success: true, data: artists })
  } catch (error) {
    next(error)
  }
}

// @desc    Get single artist
// @route   GET /api/artists/:id
// @access  Public
exports.getArtist = async (req, res, next) => {
  try {
    const artist = await Artist.findById(req.params.id)

    if (!artist) {
      return res.status(404).json({ success: false, message: "Artist not found" })
    }

    res.json({ success: true, data: artist })
  } catch (error) {
    next(error)
  }
}

// @desc    Create artist
// @route   POST /api/artists
// @access  Private/Admin/Organizer
exports.createArtist = async (req, res, next) => {
  try {
    if (req.file) {
      const imageUrl = await uploadToCloudinary(req.file)
      req.body.avatar = imageUrl
    }

    const artist = await Artist.create(req.body)

    res.status(201).json({ success: true, data: artist })
  } catch (error) {
    next(error)
  }
}

// @desc    Update artist
// @route   PUT /api/artists/:id
// @access  Private/Admin/Organizer
exports.updateArtist = async (req, res, next) => {
  try {
    let artist = await Artist.findById(req.params.id)

    if (!artist) {
      return res.status(404).json({ success: false, message: "Artist not found" })
    }

    if (req.file) {
      const imageUrl = await uploadToCloudinary(req.file)
      req.body.avatar = imageUrl
    }

    artist = await Artist.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })

    res.json({ success: true, data: artist })
  } catch (error) {
    next(error)
  }
}

// @desc    Delete artist
// @route   DELETE /api/artists/:id
// @access  Private/Admin
exports.deleteArtist = async (req, res, next) => {
  try {
    const artist = await Artist.findById(req.params.id)

    if (!artist) {
      return res.status(404).json({ success: false, message: "Artist not found" })
    }

    await artist.deleteOne()

    res.json({ success: true, data: {} })
  } catch (error) {
    next(error)
  }
}
