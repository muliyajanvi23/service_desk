
const Repair = require("../models/Repair");

// GET ALL REPAIRS
const getAllRepairs = async (req, res) => {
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

// GET REPAIR BY ID
const getRepairById = async (req, res) => {
    try {
        const repair = await Repair.findById(req.params.id)
            .populate("customerId")
            .populate("mobileId")
            .populate("technicianId");

        if (!repair) {
            return res.status(404).json({
                success: false,
                message: "Repair not found"
            });
        }

        res.status(200).json({
            success: true,
            data: repair
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// CREATE REPAIR
const createRepair = async (req, res) => {
    try {
        const {
            customerId,
            mobileId,
            technicianId,
            problem,
            status
        } = req.body;

        if (!customerId || !mobileId || !problem) {
            return res.status(400).json({
                success: false,
                message: "Customer, mobile and problem are required"
            });
        }

        const repair = await Repair.create({
            customerId,
            mobileId,
            technicianId: technicianId || null,
            problem,
            status: status || "pending"
        });

        res.status(201).json({
            success: true,
            message: "Repair created successfully",
            data: repair
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// ASSIGN TECHNICIAN
const assignTechnician = async (req, res) => {
    try {
        const { technicianId } = req.body;

        if (!technicianId) {
            return res.status(400).json({
                success: false,
                message: "Technician ID is required"
            });
        }

        const repair = await Repair.findByIdAndUpdate(
            req.params.id,
            {
                technicianId,
                status: "assigned"
            },
            { new: true, runValidators: true }
        );

        if (!repair) {
            return res.status(404).json({
                success: false,
                message: "Repair not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Technician assigned successfully",
            data: repair
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE REPAIR
const updateRepair = async (req, res) => {
    try {
        const repair = await Repair.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!repair) {
            return res.status(404).json({
                success: false,
                message: "Repair not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Repair updated successfully",
            data: repair
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE REPAIR STATUS
const updateRepairStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "pending",
            "assigned",
            "in-progress",
            "completed",
            "delivered",
            "cancelled"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid repair status"
            });
        }

        const repair = await Repair.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!repair) {
            return res.status(404).json({
                success: false,
                message: "Repair not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Repair status updated successfully",
            data: repair
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE REPAIR
const deleteRepair = async (req, res) => {
    try {
        const repair = await Repair.findByIdAndDelete(req.params.id);

        if (!repair) {
            return res.status(404).json({
                success: false,
                message: "Repair not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Repair deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET CUSTOMER REPAIRS
const getCustomerRepairs = async (req, res) => {
    try {
        const repairs = await Repair.find({
            customerId: req.params.customerId
        })
        .populate("mobileId")
        .populate("technicianId");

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
    getAllRepairs,
    getRepairById,
    createRepair,
    assignTechnician,
    updateRepair,
    updateRepairStatus,
    deleteRepair,
    getCustomerRepairs
};
