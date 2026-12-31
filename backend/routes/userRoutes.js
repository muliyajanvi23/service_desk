
const express = require("express");
const router = express.Router();

const {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser,
    getMyProfile
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

// =====================================
// GET MY PROFILE
// =====================================
router.get(
    "/profile/me",
    protect,
    getMyProfile
);

// =====================================
// GET ALL USERS
// =====================================
router.get(
    "/",
    protect,
    authorizeRoles("admin"),
    getAllUsers
);

// =====================================
// GET USER BY ID
// =====================================
router.get(
    "/:id",
    protect,
    authorizeRoles("admin"),
    getUserById
);

// =====================================
// UPDATE USER + PROFILE IMAGE
// =====================================
router.put(
    "/:id",
    protect,
    authorizeRoles("admin"),
    upload.single("profileImage"),
    updateUser
);

// =====================================
// DELETE USER
// =====================================
router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteUser
);

module.exports = router;
