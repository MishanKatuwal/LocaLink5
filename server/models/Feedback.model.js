const mongoose = require("mongoose")

const FeedbackSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      maxlength: 500,
    },
    categories: {
      venue: { type: Number, min: 1, max: 5 },
      sound: { type: Number, min: 1, max: 5 },
      artist: { type: Number, min: 1, max: 5 },
      overall: { type: Number, min: 1, max: 5 },
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    response: {
      text: String,
      respondedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      respondedAt: Date,
    },
  },
  {
    timestamps: true,
  },
)

// Ensure one feedback per user per event
FeedbackSchema.index({ user: 1, event: 1 }, { unique: true })

module.exports = mongoose.model("Feedback", FeedbackSchema)
