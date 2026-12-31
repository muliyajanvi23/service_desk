
const mongoose = require("mongoose");
const RepairPart = require("../models/RepairPart");
const Repair = require("../models/Repair");
const SparePart = require("../models/SparePart");
const connectDB = require("../config/db");

const repairPartSeeder = async () => {

    try {

        await connectDB();

        console.log("RepairPart Seeder Started...");

        // Delete Old Data
        await RepairPart.deleteMany({});

        // Get Repair IDs
        const repairs = await Repair.find().limit(2);

        // Get SparePart IDs
        const spareParts = await SparePart.find().limit(2);

        if (repairs.length < 2 || spareParts.length < 2) {
            throw new Error(
                "Please insert at least 2 Repairs and 2 SpareParts first."
            );
        }

        // Sample Data
        const repairParts = [
            {
                repairId: repairs[0]._id,
                sparePartId: spareParts[0]._id,
                quantity: 1,
                totalPrice: 1800
            },
            {
                repairId: repairs[1]._id,
                sparePartId: spareParts[1]._id,
                quantity: 1,
                totalPrice: 2500
            }
        ];

        await RepairPart.insertMany(repairParts);

        console.log("2 RepairParts Inserted Successfully!");

    } catch (error) {

        console.log("RepairPart Seeder Error:", error.message);

    } finally {

        await mongoose.disconnect();

    }
};

repairPartSeeder();
