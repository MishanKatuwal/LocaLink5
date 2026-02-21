const mongoose = require("mongoose")

const TicketTypeSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ["VIP", "Premium", "Standard", "Economy"],
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  quantity: {
    type: Number,
    required: true,
    min: 0,
  },
  available: {
    type: Number,
    required: true,
  },
  benefits: [String],
})

const EventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Event title is required"],
      trim: true,
      index: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    poster: {
      type: String,
      required: true,
    },
    images: [String],
    date: {
      type: Date,
      required: [true, "Event date is required"],
      index: true,
    },
    endDate: {
      type: Date,
    },
    time: {
      type: String,
      required: true,
    },
    genre: {
      type: String,
      required: true,
      index: true,
    },
    category: {
      type: String,
      enum: ["concert", "festival", "live-performance", "virtual"],
      default: "concert",
    },
    venue: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Venue",
      required: true,
    },
    artists: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Artist",
      },
    ],
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    tickets: [TicketTypeSchema],
    status: {
      type: String,
      enum: ["draft", "published", "ongoing", "completed", "cancelled"],
      default: "draft",
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    rating: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
    tags: [String],
    ageRestriction: {
      type: String,
      enum: ["all", "13+", "18+", "21+"],
      default: "all",
    },
    salesStats: {
      totalSold: { type: Number, default: 0 },
      totalRevenue: { type: Number, default: 0 },
    },
    schedule: [
      {
        artist: { type: mongoose.Schema.Types.ObjectId, ref: "Artist" },
        startTime: String,
        endTime: String,
        stage: String,
      },
    ],
  },
  {
    timestamps: true,
  },
)

// Index for search optimization
EventSchema.index({ title: "text", description: "text", genre: "text" })
EventSchema.index({ date: 1, featured: 1 })

module.exports = mongoose.model("Event", EventSchema)
