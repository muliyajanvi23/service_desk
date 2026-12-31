
const mongoose = require("mongoose");

const Invoice = require("../models/Invoice");
const Repair = require("../models/Repair");
const Customer = require("../models/Customer");

const connectDB = require("../config/db");

const invoiceSeeder = async () => {

    try {

        await connectDB();

        console.log("Invoice Seeder Started...");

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

        // Delete Old Invoice Data
        await Invoice.deleteMany({});

        // Invoice Sample Data
        const invoices = [

            {
                invoiceNumber: "INV001",
                repairId: repair1._id,
                customerId: customer1._id,
                totalAmount: 2500,
                paymentStatus: "Paid"
            },

            {
                invoiceNumber: "INV002",
                repairId: repair2._id,
                customerId: customer2._id,
                totalAmount: 1200,
                paymentStatus: "Pending"
            }

        ];

        await Invoice.insertMany(invoices);

        console.log("2 Invoice Records Inserted Successfully!");

    } catch (error) {

        console.log("Invoice Seeder Error:", error.message);

    } finally {

        await mongoose.disconnect();

    }
};

invoiceSeeder();
