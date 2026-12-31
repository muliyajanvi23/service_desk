
const Invoice = require("../models/Invoice");
const Repair = require("../models/Repair");
const Customer = require("../models/Customer");
const generateInvoiceNumber = require("../utils/generateInvoice");

// =====================================
// 1. CREATE INVOICE
// =====================================
const createInvoice = async (req, res) => {
    try {
        const {
            repairId,
            customerId,
            totalAmount,
            paymentStatus
        } = req.body;

        // Validation
        if (!repairId || !customerId || totalAmount === undefined) {
            return res.status(400).json({
                success: false,
                message: "Repair ID, Customer ID and Total Amount are required"
            });
        }

        if (Number(totalAmount) < 0 || !Number.isFinite(Number(totalAmount))) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid total amount"
            });
        }

        // Check Repair
        const repair = await Repair.findById(repairId);

        if (!repair) {
            return res.status(404).json({
                success: false,
                message: "Repair not found"
            });
        }

        // Check Customer
        const customer = await Customer.findById(customerId);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        // Check Duplicate Invoice
        const existingInvoice = await Invoice.findOne({ repairId });

        if (existingInvoice) {
            return res.status(400).json({
                success: false,
                message: "Invoice already exists for this repair"
            });
        }

        // Generate Invoice Number
        const invoiceNumber = generateInvoiceNumber();

        // Create Invoice
        const invoice = await Invoice.create({
            invoiceNumber,
            repairId,
            customerId,
            totalAmount,
            paymentStatus: paymentStatus || "Pending"
        });

        res.status(201).json({
            success: true,
            message: "Invoice created successfully",
            data: invoice
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// 2. GET ALL INVOICES
// =====================================
const getAllInvoices = async (req, res) => {
    try {
        const invoices = await Invoice.find()
            .populate("repairId")
            .populate("customerId")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            total: invoices.length,
            data: invoices
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// 3. GET SINGLE INVOICE
// =====================================
const getInvoiceById = async (req, res) => {
    try {
        const invoice = await Invoice.findById(req.params.id)
            .populate("repairId")
            .populate("customerId");

        if (!invoice) {
            return res.status(404).json({
                success: false,
                message: "Invoice not found"
            });
        }

        res.status(200).json({
            success: true,
            data: invoice
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// 4. GET INVOICE BY REPAIR ID
// =====================================
const getInvoiceByRepairId = async (req, res) => {
    try {
        const invoice = await Invoice.findOne({
            repairId: req.params.repairId
        })
            .populate("repairId")
            .populate("customerId");

        if (!invoice) {
            return res.status(404).json({
                success: false,
                message: "Invoice not found for this repair"
            });
        }

        res.status(200).json({
            success: true,
            data: invoice
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// 5. UPDATE INVOICE
// =====================================
const updateInvoice = async (req, res) => {
    try {
        const {
            totalAmount,
            paymentStatus
        } = req.body;

        const updateData = {};

        if (totalAmount !== undefined) {
            if (
                !Number.isFinite(Number(totalAmount)) ||
                Number(totalAmount) < 0
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Please enter a valid total amount"
                });
            }

            updateData.totalAmount = totalAmount;
        }

        if (paymentStatus !== undefined) {
            updateData.paymentStatus = paymentStatus;
        }

        const invoice = await Invoice.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        )
            .populate("repairId")
            .populate("customerId");

        if (!invoice) {
            return res.status(404).json({
                success: false,
                message: "Invoice not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Invoice updated successfully",
            data: invoice
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// 6. DELETE INVOICE
// =====================================
const deleteInvoice = async (req, res) => {
    try {
        const invoice = await Invoice.findByIdAndDelete(
            req.params.id
        );

        if (!invoice) {
            return res.status(404).json({
                success: false,
                message: "Invoice not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Invoice deleted successfully"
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
    createInvoice,
    getAllInvoices,
    getInvoiceById,
    getInvoiceByRepairId,
    updateInvoice,
    deleteInvoice
};
