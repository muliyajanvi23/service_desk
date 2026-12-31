
const Customer = require("../models/Customer");
const Repair = require("../models/Repair");

// RECEPTIONIST DASHBOARD
const getReceptionistDashboard = async (req, res) => {
    try {
        const totalCustomers = await Customer.countDocuments();
        const totalRepairs = await Repair.countDocuments();

        const pendingRepairs = await Repair.countDocuments({
            status: "pending"
        });

        const completedRepairs = await Repair.countDocuments({
            status: "completed"
        });

        res.status(200).json({
            success: true,
            data: {
                totalCustomers,
                totalRepairs,
                pendingRepairs,
                completedRepairs
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET REPAIR LIST
const getReceptionistRepairs = async (req, res) => {
    try {
        const repairs = await Repair.find()
            .populate("customerId")
            .populate("mobileId")
            .populate("technicianId")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            totalRepairs: repairs.length,
            data: repairs
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getReceptionistDashboard,
    getReceptionistRepairs
};
