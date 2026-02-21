const express = require("express")
const {
  validatePromoCode,
  getPromotions,
  createPromotion,
  updatePromotion,
  deletePromotion,
} = require("../controllers/promotion.controller")
const { protect, authorize } = require("../middleware/auth.middleware")

const router = express.Router()

router.post("/validate", validatePromoCode)

router
  .route("/")
  .get(protect, authorize("admin", "organizer"), getPromotions)
  .post(protect, authorize("admin", "organizer"), createPromotion)

router
  .route("/:id")
  .put(protect, authorize("admin", "organizer"), updatePromotion)
  .delete(protect, authorize("admin"), deletePromotion)

module.exports = router
