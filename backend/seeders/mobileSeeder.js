
const mongoose = require("mongoose");

const Mobile = require("../models/Mobile");
const Customer = require("../models/Customer");
const connectDB = require("../config/db");

const mobileSeeder = async () => {

    try {

        await connectDB();

        console.log("Mobile Seeder Started...");

        // Find Customers
        const customer1 = await Customer.findOne({
            email: "raj@gmail.com"
        });

        const customer2 = await Customer.findOne({
            email: "priya@gmail.com"
        });

        const customer3 = await Customer.findOne({
            email: "meet@gmail.com"
        });

        // Check Customer Exists
        if (!customer1 || !customer2 || !customer3) {
            throw new Error(
                "Customer data not found. Run customerSeeder first."
            );
        }

        // Delete Old Mobile Data
        await Mobile.deleteMany({});

        // Mobile Sample Data
        const mobiles = [
            {
                customerId: customer1._id,
                brand: "Samsung",
                model: "Galaxy A15",
                imei: "123456789012345"
            },
            {
                customerId: customer2._id,
                brand: "Apple",
                model: "iPhone 13",
                imei: "234567890123456"
            },
            {
                customerId: customer3._id,
                brand: "Vivo",
                model: "V29",
                imei: "345678901234567"
            },
            {
                customerId: customer1._id,
                brand: "OnePlus",
                model: "Nord CE 3",
                imei: "456789012345678"
            },
            {
                customerId: customer2._id,
                brand: "Redmi",
                model: "Note 13",
                imei: "567890123456789"
            }
        ];

        await Mobile.insertMany(mobiles);

        console.log("5 Mobile Records Inserted Successfully!");

    } catch (error) {

        console.log("Mobile Seeder Error:", error.message);

    } finally {

        await mongoose.disconnect();

    }
};

mobileSeeder();
