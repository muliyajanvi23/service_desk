
const mongoose = require("mongoose");
const SparePart = require("../models/SparePart");
const connectDB = require("../config/db");

const sparePartSeeder = async () => {

    try {

        await connectDB();

        console.log("SparePart Seeder Started...");

        // Delete Old SparePart Data
        await SparePart.deleteMany({});

        // SparePart Sample Data
        const spareParts = [
            {
                partName: "Samsung Display",
                quantity: 10,
                price: 1800
            },
            {
                partName: "iPhone Battery",
                quantity: 5,
                price: 2500
            },
            {
                partName: "Charging Port",
                quantity: 15,
                price: 300
            },
            {
                partName: "Mobile Speaker",
                quantity: 8,
                price: 500
            }
        ];

        await SparePart.insertMany(spareParts);

        console.log("4 Spare Parts Inserted Successfully!");

    } catch (error) {

        console.log("SparePart Seeder Error:", error.message);

    } finally {

        await mongoose.disconnect();

    }
};

sparePartSeeder();
