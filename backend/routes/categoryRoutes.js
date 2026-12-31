
const express = require("express");
const router = express.Router();

const {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
} = require("../controllers/categoryController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// =====================================
// CREATE CATEGORY
// =====================================
router.post(
    "/",
    protect,
    authorizeRoles("admin"),
    createCategory
);

// =====================================
// GET ALL CATEGORIES
// =====================================
router.get(
    "/",
    protect,
    getAllCategories
);

// =====================================
// GET CATEGORY BY ID
// =====================================
router.get(
    "/:id",
    protect,
    getCategoryById
);

// =====================================
// UPDATE CATEGORY
// =====================================
router.put(
    "/:id",
    protect,
    authorizeRoles("admin"),
    updateCategory
);

// =====================================
// DELETE CATEGORY
// =====================================
router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteCategory
);

module.exports = router;
