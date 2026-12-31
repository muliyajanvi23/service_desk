
const mongoose = require("mongoose");

const Repair = require("../models/Repair");
const Customer = require("../models/Customer");
const Mobile = require("../models/Mobile");
const Technician = require("../models/Technician");

const connectDB = require("../config/db");

const repairSeeder = async () => {

    try {

        await connectDB();

        console.log("Repair Seeder Started...");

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

        // Find Mobiles
        const mobile1 = await Mobile.findOne({
            imei: "123456789012345"
        });

        const mobile2 = await Mobile.findOne({
            imei: "234567890123456"
        });

        const mobile3 = await Mobile.findOne({
            imei: "345678901234567"
        });

        // Find Technicians
        const technician1 = await Technician.findOne({
            phone: "9876543214"
        });

        const technician2 = await Technician.findOne({
            phone: "9876543215"
        });

        const technician3 = await Technician.findOne({
            phone: "9876543216"
        });

        // Check All Records
        if (
            !customer1 || !customer2 || !customer3 ||
            !mobile1 || !mobile2 || !mobile3 ||
            !technician1 || !technician2 || !technician3
        ) {
            throw new Error(
                "Customer, Mobile or Technician data not found. Run previous seeders first."
            );
        }

        // Delete Old Repair Data
        await Repair.deleteMany({});

        // Repair Sample Data
        const repairs = [

            {
                customerId: customer1._id,
                mobileId: mobile1._id,
                technicianId: technician1._id,
                problem: "Display Broken",
                status: "Pending"
            },

            {
                customerId: customer2._id,
                mobileId: mobile2._id,
                technicianId: technician2._id,
                problem: "Battery Draining",
                status: "In Progress"
            },

            {
                customerId: customer3._id,
                mobileId: mobile3._id,
                technicianId: technician3._id,
                problem: "Software Problem",
                status: "Completed"
            }

        ];

        await Repair.insertMany(repairs);

        console.log("3 Repair Records Inserted Successfully!");

    } catch (error) {

        console.log("Repair Seeder Error:", error.message);

    } finally {

        await mongoose.disconnect();

    }
};

repairSeeder();
