const mongoose = require("mongoose")

const VenueSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Venue name is required"],
      trim: true,
      index: true,
    },
    address: {
      street: String,
      city: { type: String, required: true, index: true },
      state: String,
      country: { type: String, default: "India" },
      zipCode: String,
    },
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        index: "2dsphere",
      },
    },
    capacity: {
      type: Number,
      required: true,
    },
    seatingLayout: {
      rows: Number,
      seatsPerRow: Number,
      sections: [
        {
          name: String,
          type: String,
          capacity: Number,
        },
      ],
    },
    facilities: [String],
    images: [String],
    contactInfo: {
      phone: String,
      email: String,
      website: String,
    },
    ratings: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
  },
  {
    timestamps: true,
  },
)

module.exports = mongoose.model("Venue", VenueSchema)
