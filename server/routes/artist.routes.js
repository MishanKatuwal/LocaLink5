const express = require("express")
const { getArtists, getArtist, createArtist, updateArtist, deleteArtist } = require("../controllers/artist.controller")
const { protect, authorize } = require("../middleware/auth.middleware")
const upload = require("../middleware/upload.middleware")

const router = express.Router()

router.route("/").get(getArtists).post(protect, authorize("admin", "organizer"), upload.single("avatar"), createArtist)

router
  .route("/:id")
  .get(getArtist)
  .put(protect, authorize("admin", "organizer"), upload.single("avatar"), updateArtist)
  .delete(protect, authorize("admin"), deleteArtist)

module.exports = router
