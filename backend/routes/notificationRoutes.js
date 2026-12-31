
const express = require("express");
const router = express.Router();

const {
    createNotification,
    getAllNotifications,
    getNotificationById,
    getUserNotifications,
    markAsRead,
    deleteNotification,
    deleteUserNotifications
} = require("../controllers/notificationController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// =====================================
// 1. CREATE NOTIFICATION
// =====================================
router.post(
    "/",
    protect,
    authorizeRoles("admin"),
    createNotification
);

// =====================================
// 2. GET ALL NOTIFICATIONS
// =====================================
router.get(
    "/",
    protect,
    authorizeRoles("admin"),
    getAllNotifications
);

// =====================================
// 3. GET NOTIFICATIONS BY USER
// =====================================
router.get(
    "/user/:userId",
    protect,
    getUserNotifications
);

// =====================================
// 4. DELETE ALL USER NOTIFICATIONS
// =====================================
router.delete(
    "/user/:userId",
    protect,
    authorizeRoles("admin"),
    deleteUserNotifications
);

// =====================================
// 5. GET NOTIFICATION BY ID
// =====================================
router.get(
    "/:id",
    protect,
    getNotificationById
);

// =====================================
// 6. MARK NOTIFICATION AS READ
// =====================================
router.put(
    "/:id",
    protect,
    markAsRead
);

// =====================================
// 7. DELETE NOTIFICATION
// =====================================
router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteNotification
);

module.exports = router;
