
const express = require("express");
const router = express.Router();

const {
    createTechnician,
    getAllTechnicians,
    getTechnicianById,
    updateTechnician,
    deleteTechnician
} = require("../controllers/technicianController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Create Technician
router.post(
    "/",
    protect,
    authorizeRoles("admin"),
    createTechnician
);

// Get All Technicians
router.get(
    "/",
    protect,
    authorizeRoles("admin", "receptionist"),
    getAllTechnicians
);

// Get Technician By ID
router.get(
    "/:id",
    protect,
    getTechnicianById
);

// Update Technician
router.put(
    "/:id",
    protect,
    authorizeRoles("admin"),
    updateTechnician
);

// Delete Technician
router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteTechnician
);

module.exports = router;
