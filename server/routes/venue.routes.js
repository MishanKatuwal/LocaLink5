const express = require("express")
const { getVenues, getVenue, createVenue, updateVenue, deleteVenue } = require("../controllers/venue.controller")
const { protect, authorize } = require("../middleware/auth.middleware")

const router = express.Router()

router.route("/").get(getVenues).post(protect, authorize("admin", "organizer"), createVenue)

router
  .route("/:id")
  .get(getVenue)
  .put(protect, authorize("admin", "organizer"), updateVenue)
  .delete(protect, authorize("admin"), deleteVenue)

module.exports = router
