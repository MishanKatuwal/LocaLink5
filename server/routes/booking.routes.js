const express = require("express")
const {
  createBooking,
  getMyBookings,
  getBooking,
  cancelBooking,
  getAllBookings,
} = require("../controllers/booking.controller")
const { protect, authorize } = require("../middleware/auth.middleware")

const router = express.Router()

router.route("/").post(protect, createBooking).get(protect, authorize("admin"), getAllBookings)

router.get("/my-bookings", protect, getMyBookings)

router.route("/:id").get(protect, getBooking)

router.put("/:id/cancel", protect, cancelBooking)

module.exports = router
