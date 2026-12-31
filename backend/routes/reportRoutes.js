
const express = require("express");

const router = express.Router();

const {
    getDailyReport,
    getMonthlyReport,
    getYearlyReport
} = require("../controllers/reportController");

const { protect } = require("../middleware/authMiddleware");

const { authorizeRoles } = require("../middleware/roleMiddleware");

// Daily Report
router.get(
    "/daily",
    protect,
    authorizeRoles("admin"),
    getDailyReport
);

// Monthly Report
router.get(
    "/monthly",
    protect,
    authorizeRoles("admin"),
    getMonthlyReport
);

// Yearly Report
router.get(
    "/yearly",
    protect,
    authorizeRoles("admin"),
    getYearlyReport
);

module.exports = router;
