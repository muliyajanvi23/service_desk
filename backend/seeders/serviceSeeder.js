
const mongoose = require("mongoose");
const Service = require("../models/Service");
const connectDB = require("../config/db");

const serviceSeeder = async () => {

    try {

        await connectDB();

        console.log("Service Seeder Started...");

        // Delete Old Service Data
        await Service.deleteMany({});

        // Service Sample Data
        const services = [
            {
                serviceName: "Display Replacement",
                description: "Mobile screen replacement",
                price: 2500
            },
            {
                serviceName: "Battery Replacement",
                description: "Mobile battery replacement",
                price: 1200
            },
            {
                serviceName: "Software Update",
                description: "Mobile software update",
                price: 500
            },
            {
                serviceName: "Charging Port Repair",
                description: "Charging port repairing",
                price: 800
            }
        ];

        await Service.insertMany(services);

        console.log("4 Services Inserted Successfully!");

    } catch (error) {

        console.log("Service Seeder Error:", error.message);

    } finally {

        await mongoose.disconnect();

    }
};

serviceSeeder();
