
const mongoose = require("mongoose");

const Feedback = require("../models/Feedback");
const Customer = require("../models/Customer");
const Repair = require("../models/Repair");

const connectDB = require("../config/db");

const feedbackSeeder = async () => {

    try {

        await connectDB();

        console.log("Feedback Seeder Started...");

        // Find Customers
        const customer1 = await Customer.findOne({
            email: "raj@gmail.com"
        });

        const customer2 = await Customer.findOne({
            email: "priya@gmail.com"
        });

        // Check Customers
        if (!customer1 || !customer2) {
            throw new Error(
                "Customer data not found. Run customerSeeder first."
            );
        }

        // Find Repairs
        const repair1 = await Repair.findOne({
            customerId: customer1._id
        });

        const repair2 = await Repair.findOne({
            customerId: customer2._id
        });

        // Check Repairs
        if (!repair1 || !repair2) {
            throw new Error(
                "Repair data not found. Run repairSeeder first."
            );
        }

        // Delete Old Feedback Data
        await Feedback.deleteMany({});

        // Feedback Sample Data
        const feedbacks = [

            {
                customerId: customer1._id,
                repairId: repair1._id,
                rating: 5,
                comment: "Excellent Service"
            },

            {
                customerId: customer2._id,
                repairId: repair2._id,
                rating: 4,
                comment: "Good Service"
            }

        ];

        await Feedback.insertMany(feedbacks);

        console.log("2 Feedback Records Inserted Successfully!");

    } catch (error) {

        console.log("Feedback Seeder Error:", error.message);

    } finally {

        await mongoose.disconnect();

    }
};

feedbackSeeder();
