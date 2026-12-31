
const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema({

    invoiceNumber: {
        type: String,
        required: true,
        unique: true
    },

    repairId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Repair",
        required: true
    },

    customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Customer",
        required: true
    },

    totalAmount: {
        type: Number,
        required: true,
        min: 0
    },

    paymentStatus: {
        type: String,
        enum: ["Paid", "Pending", "Failed"],
        default: "Pending"
    }

}, {
    timestamps: true
});

const Invoice = mongoose.model("Invoice", invoiceSchema);

module.exports = Invoice;
