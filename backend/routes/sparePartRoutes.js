
const express = require("express");
const router = express.Router();

const {
    createSparePart,
    getAllSpareParts,
    getSparePartById,
    updateSparePart,
    deleteSparePart
} = require("../controllers/sparePartController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// =====================================
// CREATE SPARE PART
// Admin Only
// =====================================
router.post(
    "/",
    protect,
    authorizeRoles("admin"),
    createSparePart
);

// =====================================
// GET ALL SPARE PARTS
// Admin, Receptionist, Technician
// =====================================
router.get(
    "/",
    protect,
    authorizeRoles("admin", "receptionist", "technician"),
    getAllSpareParts
);

// =====================================
// GET SPARE PART BY ID
// =====================================
router.get(
    "/:id",
    protect,
    authorizeRoles("admin", "receptionist", "technician"),
    getSparePartById
);

// =====================================
// UPDATE SPARE PART
// Admin Only
// =====================================
router.put(
    "/:id",
    protect,
    authorizeRoles("admin"),
    updateSparePart
);

// =====================================
// DELETE SPARE PART
// Admin Only
// =====================================
router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteSparePart
);

module.exports = router;
