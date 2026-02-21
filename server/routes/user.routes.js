const express = require("express")
const { getUsers, getUser, updateProfile, updateUserRole, deleteUser } = require("../controllers/user.controller")
const { protect, authorize } = require("../middleware/auth.middleware")
const upload = require("../middleware/upload.middleware")

const router = express.Router()

router.get("/", protect, authorize("admin"), getUsers)
router.put("/profile", protect, upload.single("avatar"), updateProfile)

router.route("/:id").get(protect, authorize("admin"), getUser).delete(protect, authorize("admin"), deleteUser)

router.put("/:id/role", protect, authorize("admin"), updateUserRole)

module.exports = router
