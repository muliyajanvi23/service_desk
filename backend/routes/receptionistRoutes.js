
const express = require("express");
const router = express.Router();

const {
    getReceptionistDashboard,
    getReceptionistRepairs
} = require("../controllers/receptionistController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Receptionist Dashboard
router.get(
    "/dashboard",
    protect,
    authorizeRoles("receptionist"),
    getReceptionistDashboard
);

// Get All Repairs
router.get(
    "/repairs",
    protect,
    authorizeRoles("receptionist"),
    getReceptionistRepairs
);

module.exports = router;
