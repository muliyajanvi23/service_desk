
const express = require("express");
const router = express.Router();

const {
    addRepairPart,
    getAllRepairParts,
    getRepairPartsByRepair,
    deleteRepairPart
} = require("../controllers/repairPartController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// =====================================
// 1. ADD SPARE PART TO REPAIR
// =====================================
router.post(
    "/",
    protect,
    authorizeRoles("admin", "receptionist", "technician"),
    addRepairPart
);

// =====================================
// 2. GET ALL REPAIR PARTS
// =====================================
router.get(
    "/",
    protect,
    authorizeRoles("admin", "receptionist", "technician"),
    getAllRepairParts
);

// =====================================
// 3. GET REPAIR PARTS BY REPAIR ID
// =====================================
router.get(
    "/repair/:repairId",
    protect,
    getRepairPartsByRepair
);

// =====================================
// 4. DELETE REPAIR PART
// =====================================
router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteRepairPart
);

module.exports = router;
