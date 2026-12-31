
const express = require("express");
const router = express.Router();

const {
    createMobile,
    getAllMobiles,
    getMobileById,
    updateMobile,
    deleteMobile
} = require("../controllers/mobileController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const upload = require("../middleware/uploadMiddleware");

// =====================================
// 1. CREATE MOBILE
// =====================================
router.post(
    "/",
    protect,
    authorizeRoles("admin", "receptionist", "customer"),
    upload.single("image"),
    createMobile
);

// =====================================
// 2. GET ALL MOBILES
// =====================================
router.get(
    "/",
    protect,
    authorizeRoles("admin", "receptionist"),
    getAllMobiles
);

// =====================================
// 3. GET MOBILE BY ID
// =====================================
router.get(
    "/:id",
    protect,
    getMobileById
);

// =====================================
// 4. UPDATE MOBILE
// =====================================
router.put(
    "/:id",
    protect,
    authorizeRoles("admin", "receptionist", "customer"),
    upload.single("image"),
    updateMobile
);

// =====================================
// 5. DELETE MOBILE
// =====================================
router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteMobile
);

module.exports = router;
