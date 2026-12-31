
const Notification = require("../models/Notification");

// =====================================
// 1. CREATE NOTIFICATION
// =====================================
const createNotification = async (req, res) => {
    try {
        const {
            userId,
            title,
            message
        } = req.body;

        if (!userId || !title || !message) {
            return res.status(400).json({
                success: false,
                message: "User ID, title and message are required"
            });
        }

        const notification = await Notification.create({
            userId,
            title,
            message,
            status: "Unread"
        });

        res.status(201).json({
            success: true,
            message: "Notification created successfully",
            data: notification
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// 2. GET ALL NOTIFICATIONS
// =====================================
const getAllNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find()
            .populate("userId", "name email role")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            total: notifications.length,
            data: notifications
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// 3. GET NOTIFICATIONS BY USER
// =====================================
const getUserNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find({
            userId: req.params.userId
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            total: notifications.length,
            data: notifications
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// 4. GET SINGLE NOTIFICATION
// =====================================
const getNotificationById = async (req, res) => {
    try {
        const notification = await Notification.findById(
            req.params.id
        ).populate("userId", "name email role");

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }

        res.status(200).json({
            success: true,
            data: notification
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// 5. MARK NOTIFICATION AS READ
// =====================================
const markAsRead = async (req, res) => {
    try {
        const notification = await Notification.findByIdAndUpdate(
            req.params.id,
            {
                status: "Read"
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Notification marked as read",
            data: notification
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// 6. DELETE NOTIFICATION
// =====================================
const deleteNotification = async (req, res) => {
    try {
        const notification = await Notification.findByIdAndDelete(
            req.params.id
        );

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Notification deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// 7. DELETE ALL USER NOTIFICATIONS
// =====================================
const deleteUserNotifications = async (req, res) => {
    try {
        const result = await Notification.deleteMany({
            userId: req.params.userId
        });

        res.status(200).json({
            success: true,
            message: "User notifications deleted successfully",
            deletedCount: result.deletedCount
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// EXPORT FUNCTIONS
// =====================================
module.exports = {
    createNotification,
    getAllNotifications,
    getUserNotifications,
    getNotificationById,
    markAsRead,
    deleteNotification,
    deleteUserNotifications
};
