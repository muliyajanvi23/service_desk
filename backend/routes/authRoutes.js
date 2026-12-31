
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getProfile
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

// =====================================
// USER REGISTRATION
// =====================================
router.post(
    "/register",
    registerUser
);

// =====================================
// USER LOGIN
// =====================================
router.post(
    "/login",
    loginUser
);

// =====================================
// GET LOGGED-IN USER PROFILE
// =====================================
router.get(
    "/profile",
    protect,
    getProfile
);

// =====================================
// USER LOGOUT
// =====================================
router.post(
    "/logout",
    protect,
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Logout successful"
        });
    }
);

module.exports = router;
