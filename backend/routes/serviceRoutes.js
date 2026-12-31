
const express = require("express");
const router = express.Router();

const {
    createService,
    getAllServices,
    getServiceById,
    updateService,
    deleteService
} = require("../controllers/serviceController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// =====================================
// CREATE SERVICE
// =====================================
router.post(
    "/",
    protect,
    authorizeRoles("admin"),
    createService
);

// =====================================
// GET ALL SERVICES
// =====================================
router.get(
    "/",
    protect,
    getAllServices
);

// =====================================
// GET SERVICE BY ID
// =====================================
router.get(
    "/:id",
    protect,
    getServiceById
);

// =====================================
// UPDATE SERVICE
// =====================================
router.put(
    "/:id",
    protect,
    authorizeRoles("admin"),
    updateService
);

// =====================================
// DELETE SERVICE
// =====================================
router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteService
);

module.exports = router;
