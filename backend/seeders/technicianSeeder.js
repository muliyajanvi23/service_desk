const mongoose = require("mongoose");
const Technician = require("../models/Technician");
const connectDB = require("../config/db");

const technicianSeeder = async () => {
    try {
        await connectDB();

        console.log("Technician Seeder Started...");

        await Technician.deleteMany({});

        const technicians = [
            {
                name: "Amit Shah",
                phone: "9876543214",
                specialization: "Display Repair",
                experience: 3
            },
            {
                name: "Ravi Patel",
                phone: "9876543215",
                specialization: "Battery Repair",
                experience: 2
            },
            {
                name: "Karan Joshi",
                phone: "9876543216",
                specialization: "Software Repair",
                experience: 4
            }
        ];

        await Technician.insertMany(technicians);

        console.log("3 Technicians Inserted Successfully!");

    } catch (error) {
        console.log("Technician Seeder Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

technicianSeeder();