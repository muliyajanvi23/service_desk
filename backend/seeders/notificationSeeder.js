
const mongoose = require("mongoose");

const Notification = require("../models/Notification");
const User = require("../models/User");

const connectDB = require("../config/db");

const notificationSeeder = async () => {

    try {

        await connectDB();

        console.log("Notification Seeder Started...");

        // Find Users
        const user1 = await User.findOne({
            role: "customer"
        });

        const user2 = await User.findOne({
            role: "receptionist"
        });

        // Check Users
        if (!user1 || !user2) {
            throw new Error(
                "User data not found. Run userSeeder first."
            );
        }

        // Delete Old Notification Data
        await Notification.deleteMany({});

        // Notification Sample Data
        const notifications = [

            {
                userId: user1._id,
                title: "Repair Started",
                message: "Your mobile repair has started.",
                status: "Unread"
            },

            {
                userId: user2._id,
                title: "Payment Received",
                message: "Your payment has been received.",
                status: "Read"
            }

        ];

        await Notification.insertMany(notifications);

        console.log(
            "2 Notification Records Inserted Successfully!"
        );

    } catch (error) {

        console.log(
            "Notification Seeder Error:",
            error.message
        );

    } finally {

        await mongoose.disconnect();

    }
};

notificationSeeder();
