
const SparePart = require("../models/SparePart");

// GET ALL SPARE PARTS
const getAllSpareParts = async (req, res) => {
    try {
        const spareParts = await SparePart.find();

        res.status(200).json({
            success: true,
            totalSpareParts: spareParts.length,
            data: spareParts
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET SPARE PART BY ID
const getSparePartById = async (req, res) => {
    try {
        const sparePart = await SparePart.findById(req.params.id);

        if (!sparePart) {
            return res.status(404).json({
                success: false,
                message: "Spare part not found"
            });
        }

        res.status(200).json({
            success: true,
            data: sparePart
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// CREATE SPARE PART
const createSparePart = async (req, res) => {
    try {
        const { partName, quantity, price } = req.body;

        if (
            !partName ||
            quantity === undefined ||
            price === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const sparePart = await SparePart.create({
            partName,
            quantity,
            price
        });

        res.status(201).json({
            success: true,
            message: "Spare part added successfully",
            data: sparePart
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE SPARE PART
const updateSparePart = async (req, res) => {
    try {
        const sparePart = await SparePart.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!sparePart) {
            return res.status(404).json({
                success: false,
                message: "Spare part not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Spare part updated successfully",
            data: sparePart
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE SPARE PART
const deleteSparePart = async (req, res) => {
    try {
        const sparePart = await SparePart.findByIdAndDelete(
            req.params.id
        );

        if (!sparePart) {
            return res.status(404).json({
                success: false,
                message: "Spare part not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Spare part deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE STOCK
const updateSparePartStock = async (req, res) => {
    try {
        const { quantity } = req.body;

        if (
            !Number.isInteger(quantity) ||
            quantity < 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid quantity is required"
            });
        }

        const sparePart = await SparePart.findByIdAndUpdate(
            req.params.id,
            { quantity },
            { new: true, runValidators: true }
        );

        if (!sparePart) {
            return res.status(404).json({
                success: false,
                message: "Spare part not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Stock updated successfully",
            data: sparePart
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getAllSpareParts,
    getSparePartById,
    createSparePart,
    updateSparePart,
    deleteSparePart,
    updateSparePartStock
};
