
const mongoose = require("mongoose");

const Payment = require("../models/Payment");
const Repair = require("../models/Repair");
const Customer = require("../models/Customer");

const connectDB = require("../config/db");

const paymentSeeder = async () => {

    try {

        await connectDB();

        console.log("Payment Seeder Started...");

        // Find Customers
        const customer1 = await Customer.findOne({
            email: "raj@gmail.com"
        });

        const customer2 = await Customer.findOne({
            email: "priya@gmail.com"
        });

        // Find Repairs
        const repair1 = await Repair.findOne({
            customerId: customer1?._id
        });

        const repair2 = await Repair.findOne({
            customerId: customer2?._id
        });

        // Check Records
        if (!customer1 || !customer2 || !repair1 || !repair2) {
            throw new Error(
                "Customer or Repair data not found. Run previous seeders first."
            );
        }

        // Delete Old Payment Data
        await Payment.deleteMany({});

        // Payment Sample Data
        const payments = [

            {
                repairId: repair1._id,
                customerId: customer1._id,
                paymentMethod: "Cash",
                amount: 2500,
                status: "Paid"
            },

            {
                repairId: repair2._id,
                customerId: customer2._id,
                paymentMethod: "UPI",
                amount: 1200,
                status: "Pending"
            }

        ];

        await Payment.insertMany(payments);

        console.log("2 Payment Records Inserted Successfully!");

    } catch (error) {

        console.log("Payment Seeder Error:", error.message);

    } finally {

        await mongoose.disconnect();

    }
};

paymentSeeder();
