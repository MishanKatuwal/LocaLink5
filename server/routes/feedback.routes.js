const express = require("express")
const { createFeedback, getEventFeedback, getAllFeedback } = require("../controllers/feedback.controller")
const { protect, authorize } = require("../middleware/auth.middleware")

const router = express.Router()

router.route("/").post(protect, createFeedback).get(protect, authorize("admin"), getAllFeedback)

router.get("/event/:eventId", getEventFeedback)

module.exports = router
