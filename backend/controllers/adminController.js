
const User = require("../models/User");
const Customer = require("../models/Customer");
const Technician = require("../models/Technician");
const Repair = require("../models/Repair");
const Payment = require("../models/Payment");

// ADMIN DASHBOARD
const getAdminDashboard = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalCustomers = await Customer.countDocuments();
        const totalTechnicians = await Technician.countDocuments();
        const totalRepairs = await Repair.countDocuments();

        const pendingRepairs = await Repair.countDocuments({
            status: "pending"
        });

        const completedRepairs = await Repair.countDocuments({
            status: "completed"
        });

        const payments = await Payment.find({
            paymentStatus: "paid"
        });

        const totalRevenue = payments.reduce(
            (total, payment) => total + payment.amount,
            0
        );

        res.status(200).json({
            success: true,
            data: {
                totalUsers,
                totalCustomers,
                totalTechnicians,
                totalRepairs,
                pendingRepairs,
                completedRepairs,
                totalRevenue
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET ALL STAFF
const getAllStaff = async (req, res) => {
    try {
        const staff = await User.find({
            role: {
                $in: ["admin", "receptionist", "technician"]
            }
        }).select("-password");

        res.status(200).json({
            success: true,
            totalStaff: staff.length,
            data: staff
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getAdminDashboard,
    getAllStaff
};
