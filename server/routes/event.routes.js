const express = require("express")
const {
  getEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
  getSeatAvailability,
} = require("../controllers/event.controller")
const { protect, authorize } = require("../middleware/auth.middleware")
const upload = require("../middleware/upload.middleware")

const router = express.Router()

router.route("/").get(getEvents).post(protect, authorize("admin", "organizer"), upload.single("image"), createEvent)

router
  .route("/:id")
  .get(getEvent)
  .put(protect, authorize("admin", "organizer"), upload.single("image"), updateEvent)
  .delete(protect, authorize("admin", "organizer"), deleteEvent)

router.get("/:id/seats", getSeatAvailability)

module.exports = router
