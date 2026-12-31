
const express = require("express");
const router = express.Router();

const {
    createRepair,
    getAllRepairs,
    getRepairById,
    getCustomerRepairs,
    updateRepair,
    updateRepairStatus,
    assignTechnician,
    deleteRepair
} = require("../controllers/repairController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// =====================================
// CREATE REPAIR
// =====================================
router.post(
    "/",
    protect,
    authorizeRoles("admin", "receptionist", "customer"),
    createRepair
);

// =====================================
// GET ALL REPAIRS
// =====================================
router.get(
    "/",
    protect,
    authorizeRoles("admin", "receptionist"),
    getAllRepairs
);

// =====================================
// GET CUSTOMER REPAIRS
// =====================================
router.get(
    "/customer/:customerId",
    protect,
    getCustomerRepairs
);

// =====================================
// ASSIGN TECHNICIAN
// =====================================
router.put(
    "/assign/:id",
    protect,
    authorizeRoles("admin", "receptionist"),
    assignTechnician
);

// =====================================
// UPDATE REPAIR STATUS
// =====================================
router.put(
    "/status/:id",
    protect,
    authorizeRoles("admin", "technician"),
    updateRepairStatus
);

// =====================================
// UPDATE REPAIR
// =====================================
router.put(
    "/:id",
    protect,
    authorizeRoles("admin", "receptionist"),
    updateRepair
);

// =====================================
// GET REPAIR BY ID
// =====================================
router.get(
    "/:id",
    protect,
    getRepairById
);

// =====================================
// DELETE REPAIR
// =====================================
router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteRepair
);

module.exports = router;
