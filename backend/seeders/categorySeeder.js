
const mongoose = require("mongoose");
const Category = require("../models/Category");
const connectDB = require("../config/db");

const categorySeeder = async () => {

    try {

        await connectDB();

        console.log("Category Seeder Started...");

        // Delete Old Category Data
        await Category.deleteMany({});

        // Category Sample Data
        const categories = [
            {
                categoryName: "Display Repair",
                description: "Mobile screen replacement"
            },
            {
                categoryName: "Battery Repair",
                description: "Mobile battery replacement"
            },
            {
                categoryName: "Software Repair",
                description: "Software update and troubleshooting"
            },
            {
                categoryName: "Charging Repair",
                description: "Charging port repairing"
            },
            {
                categoryName: "Speaker Repair",
                description: "Mobile speaker repairing"
            }
        ];

        await Category.insertMany(categories);

        console.log("5 Categories Inserted Successfully!");

    } catch (error) {

        console.log("Category Seeder Error:", error.message);

    } finally {

        await mongoose.disconnect();

    }
};

categorySeeder();
