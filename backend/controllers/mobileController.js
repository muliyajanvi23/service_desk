
const Mobile = require("../models/Mobile");
const Customer = require("../models/Customer");
const fs = require("fs");
const path = require("path");

// =====================================
// 1. CREATE MOBILE
// =====================================
const createMobile = async (req, res) => {
    try {
        const {
            customerId,
            brand,
            model,
            imei
        } = req.body;

        if (!customerId || !brand || !model || !imei) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const customer = await Customer.findById(customerId);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        const existingMobile = await Mobile.findOne({ imei });

        if (existingMobile) {
            return res.status(400).json({
                success: false,
                message: "IMEI already exists"
            });
        }

        const mobile = await Mobile.create({
            customerId,
            brand,
            model,
            imei,
            image: req.file
                ? "uploads/mobiles/" + req.file.filename
                : ""
        });

        res.status(201).json({
            success: true,
            message: "Mobile added successfully",
            data: mobile
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// =====================================
// 2. GET ALL MOBILES
// =====================================
const getAllMobiles = async (req, res) => {
    try {
        const mobiles = await Mobile.find()
            .populate("customerId")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            total: mobiles.length,
            data: mobiles
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// =====================================
// 3. GET MOBILE BY ID
// =====================================
const getMobileById = async (req, res) => {
    try {
        const mobile = await Mobile.findById(req.params.id)
            .populate("customerId");

        if (!mobile) {
            return res.status(404).json({
                success: false,
                message: "Mobile not found"
            });
        }

        res.status(200).json({
            success: true,
            data: mobile
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// =====================================
// 4. UPDATE MOBILE
// =====================================
const updateMobile = async (req, res) => {
    try {
        const mobile = await Mobile.findById(req.params.id);

        if (!mobile) {
            return res.status(404).json({
                success: false,
                message: "Mobile not found"
            });
        }

        const { customerId, brand, model, imei } = req.body;

        if (customerId !== undefined) {
            const customer = await Customer.findById(customerId);

            if (!customer) {
                return res.status(404).json({
                    success: false,
                    message: "Customer not found"
                });
            }

            mobile.customerId = customerId;
        }

        if (imei !== undefined && imei !== mobile.imei) {
            const existingMobile = await Mobile.findOne({ imei });

            if (existingMobile) {
                return res.status(400).json({
                    success: false,
                    message: "IMEI already exists"
                });
            }
            mobile.imei = imei;
        }

        if (brand !== undefined) mobile.brand = brand;
        if (model !== undefined) mobile.model = model;

        if (req.file) {
            if (mobile.image) {
                const oldPath = path.join(
                    __dirname,
                    "..",
                    mobile.image
                );

                if (fs.existsSync(oldPath)) {
                    fs.unlinkSync(oldPath);
                }
            }

            mobile.image = "uploads/mobiles/" + req.file.filename;
        }

        await mobile.save();

        res.status(200).json({
            success: true,
            message: "Mobile updated successfully",
            data: mobile
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// =====================================
// 5. DELETE MOBILE
// =====================================
const deleteMobile = async (req, res) => {
    try {
        const mobile = await Mobile.findById(req.params.id);

        if (!mobile) {
            return res.status(404).json({
                success: false,
                message: "Mobile not found"
            });
        }

        if (mobile.image) {
            const imagePath = path.join(
                __dirname,
                "..",
                mobile.image
                
            );

            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }

        await mobile.deleteOne();

        res.status(200).json({
            success: true,
            message: "Mobile deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// =====================================
// EXPORT FUNCTIONS
// =====================================
module.exports = {
    createMobile,
    getAllMobiles,
    getMobileById,
    updateMobile,
    deleteMobile
};
