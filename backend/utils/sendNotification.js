
const Notification = require("../models/Notification");

// =====================================
// SEND NOTIFICATION
// =====================================
const sendNotification = async (
    userId,
    title,
    message
) => {
    try {

        // Validate Required Fields
        if (!userId || !title || !message) {
            throw new Error(
                "User ID, Title and Message are required"
            );
        }

        // Create Notification
        const notification = await Notification.create({
            userId,
            title,
            message,
            status: "Unread"
        });

        return notification;

    } catch (error) {

        console.error(
            "Send Notification Error:",
            error.message
        );

        throw error;
    }
};

// =====================================
// EXPORT FUNCTION
// =====================================
module.exports = sendNotification;
