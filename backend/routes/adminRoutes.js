
const express = require("express");
const router = express.Router();

const {
    getAdminDashboard
} = require("../controllers/adminController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Admin Dashboard
router.get(
    "/dashboard",
    protect,
    authorizeRoles("admin"),
    getAdminDashboard
);

module.exports = router;
