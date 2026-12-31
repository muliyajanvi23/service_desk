
const Payment = require("../models/Payment");
const Repair = require("../models/Repair");

// GET ALL PAYMENTS
const getAllPayments = async (req, res) => {
    try {
        const payments = await Payment.find()
            .populate("repairId")
            .populate("customerId")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            totalPayments: payments.length,
            data: payments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET PAYMENT BY ID
const getPaymentById = async (req, res) => {
    try {
        const payment = await Payment.findById(req.params.id)
            .populate("repairId")
            .populate("customerId");

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: "Payment not found"
            });
        }

        res.status(200).json({
            success: true,
            data: payment
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// CREATE PAYMENT
const createPayment = async (req, res) => {
    try {
        const {
            repairId,
            customerId,
            amount,
            paymentMethod
        } = req.body;

        if (
            !repairId ||
            !customerId ||
            amount === undefined ||
            !paymentMethod
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (Number(amount) <= 0 || !Number.isFinite(Number(amount))) {
            return res.status(400).json({
                success: false,
                message: "Amount must be greater than zero"
            });
        }

        const repair = await Repair.findById(repairId);

        if (!repair) {
            return res.status(404).json({
                success: false,
                message: "Repair not found"
            });
        }

        const payment = await Payment.create({
            repairId,
            customerId,
            amount,
            paymentMethod,
            paymentStatus: "paid"
        });

        res.status(201).json({
            success: true,
            message: "Payment recorded successfully",
            data: payment
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE PAYMENT STATUS
const updatePaymentStatus = async (req, res) => {
    try {
        const { paymentStatus } = req.body;

        const allowedStatuses = [
            "paid",
            "pending",
            "failed"
        ];

        if (!allowedStatuses.includes(paymentStatus)) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment status"
            });
        }

        const payment = await Payment.findByIdAndUpdate(
            req.params.id,
            { paymentStatus },
            { new: true, runValidators: true }
        );

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: "Payment not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Payment status updated successfully",
            data: payment
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// GET CUSTOMER PAYMENTS
const getCustomerPayments = async (req, res) => {
    try {
        const payments = await Payment.find({
            customerId: req.params.customerId
        }).populate("repairId");

        res.status(200).json({
            success: true,
            totalPayments: payments.length,
            data: payments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE PAYMENT
const deletePayment = async (req, res) => {
    try {
        const payment = await Payment.findByIdAndDelete(
            req.params.id
        );

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: "Payment not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Payment deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getAllPayments,
    getPaymentById,
    createPayment,
    updatePaymentStatus,
    getCustomerPayments,
    deletePayment
};
