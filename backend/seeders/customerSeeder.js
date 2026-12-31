
const Customer = require("../models/Customer");
const connectDB = require("../config/db");
const mongoose = require("mongoose");

const customerSeeder = async () => {

    try {

        await connectDB();

        console.log("Customer Seeder Started...");

        await Customer.deleteMany({});

        const customers = [
            {
                name: "Raj Patel",
                phone: "9876543210",
                email: "raj@gmail.com",
                address: "Mundra, Gujarat"
            },
            {
                name: "Priya Shah",
                phone: "9876543211",
                email: "priya@gmail.com",
                address: "Bhuj, Gujarat"
            },
            {
                name: "Meet Joshi",
                phone: "9876543212",
                email: "meet@gmail.com",
                address: "Gandhidham, Gujarat"
            }
        ];

        await Customer.insertMany(customers);

        console.log("3 Customers Inserted Successfully!");

    } catch (error) {

        console.log("Customer Seeder Error:", error);

    } finally {

        await mongoose.disconnect();

    }
};

customerSeeder();
