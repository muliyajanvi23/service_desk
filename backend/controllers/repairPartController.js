
const RepairPart = require("../models/RepairPart");
const Repair = require("../models/Repair");
const SparePart = require("../models/SparePart");

// GET ALL REPAIR PARTS
const getAllRepairParts = async (req, res) => {
    try {
        const repairParts = await RepairPart.find()
            .populate("repairId")
            .populate("sparePartId");

        res.status(200).json({
            success: true,
            totalRepairParts: repairParts.length,
            data: repairParts
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ADD SPARE PART TO REPAIR
const addRepairPart = async (req, res) => {
    try {
        const { repairId, sparePartId, quantity } = req.body;

        if (!repairId || !sparePartId || !quantity) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (!Number.isInteger(quantity) || quantity <= 0) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be a positive integer"
            });
        }

        const repair = await Repair.findById(repairId);
        const sparePart = await SparePart.findById(sparePartId);

        if (!repair || !sparePart) {
            return res.status(404).json({
                success: false,
                message: "Repair or spare part not found"
            });
        }

        if (sparePart.quantity < quantity) {
            return res.status(400).json({
                success: false,
                message: "Insufficient spare part stock"
            });
        }

        const repairPart = await RepairPart.create({
            repairId,
            sparePartId,
            quantity
        });

        sparePart.quantity -= quantity;
        await sparePart.save();

        res.status(201).json({
            success: true,
            message: "Spare part added to repair successfully",
            data: repairPart
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// GET REPAIR PARTS BY REPAIR ID
const getRepairPartsByRepair = async (req, res) => {
    try {
        const repairParts = await RepairPart.find({
            repairId: req.params.repairId
        }).populate("sparePartId");

        res.status(200).json({
            success: true,
            totalRepairParts: repairParts.length,
            data: repairParts
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE REPAIR PART
const deleteRepairPart = async (req, res) => {
    try {
        const repairPart = await RepairPart.findById(
            req.params.id
        );

        if (!repairPart) {
            return res.status(404).json({
                success: false,
                message: "Repair part not found"
            });
        }

        const sparePart = await SparePart.findById(
            repairPart.sparePartId
        );

        if (sparePart) {
            sparePart.quantity += repairPart.quantity;
            await sparePart.save();
        }

        await repairPart.deleteOne();

        res.status(200).json({
            success: true,
            message: "Repair part deleted and stock restored"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getAllRepairParts,
    addRepairPart,
    getRepairPartsByRepair,
    deleteRepairPart
};
