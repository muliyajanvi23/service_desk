
const Technician = require("../models/Technician");
const Repair = require("../models/Repair");

// GET ALL TECHNICIANS
const getAllTechnicians = async (req, res) => {
    try {
        const technicians = await Technician.find()
            .populate("userId", "name email");

        res.status(200).json({
            success: true,
            totalTechnicians: technicians.length,
            data: technicians
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET TECHNICIAN BY ID
const getTechnicianById = async (req, res) => {
    try {
        const technician = await Technician.findById(req.params.id)
            .populate("userId", "name email");

        if (!technician) {
            return res.status(404).json({
                success: false,
                message: "Technician not found"
            });
        }

        res.status(200).json({
            success: true,
            data: technician
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// CREATE TECHNICIAN PROFILE
const createTechnician = async (req, res) => {
    try {
        const technician = await Technician.create(req.body);

        res.status(201).json({
            success: true,
            message: "Technician created successfully",
            data: technician
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE TECHNICIAN
const updateTechnician = async (req, res) => {
    try {
        const technician = await Technician.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!technician) {
            return res.status(404).json({
                success: false,
                message: "Technician not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Technician updated successfully",
            data: technician
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE TECHNICIAN
const deleteTechnician = async (req, res) => {
    try {
        const technician = await Technician.findByIdAndDelete(
            req.params.id
        );

        if (!technician) {
            return res.status(404).json({
                success: false,
                message: "Technician not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Technician deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET MY ASSIGNED REPAIRS
const getMyRepairs = async (req, res) => {
    try {
        const technician = await Technician.findOne({
            userId: req.user._id
        });

        if (!technician) {
            return res.status(404).json({
                success: false,
                message: "Technician profile not found"
            });
        }

        const repairs = await Repair.find({
            technicianId: technician._id
        })
        .populate("customerId")
        .populate("mobileId")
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

// UPDATE REPAIR STATUS
const updateMyRepairStatus = async (req, res) => {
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

        const technician = await Technician.findOne({
            userId: req.user._id
        });

        if (!technician) {
            return res.status(404).json({
                success: false,
                message: "Technician profile not found"
            });
        }

        const repair = await Repair.findOneAndUpdate(
            {
                _id: req.params.repairId,
                technicianId: technician._id
            },
            { status },
            { new: true, runValidators: true }
        );

        if (!repair) {
            return res.status(404).json({
                success: false,
                message: "Assigned repair not found"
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

module.exports = {
    getAllTechnicians,
    getTechnicianById,
    createTechnician,
    updateTechnician,
    deleteTechnician,
    getMyRepairs,
    updateMyRepairStatus
};
