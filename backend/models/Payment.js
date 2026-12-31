
const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({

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

    paymentMethod: {
        type: String,
        enum: ["Cash", "UPI", "Card", "Net Banking"],
        required: true
    },

    amount: {
        type: Number,
        required: true,
        min: 0
    },

    status: {
        type: String,
        enum: ["Paid", "Pending", "Failed"],
        default: "Pending"
    }

}, {
    timestamps: true
});

const Payment = mongoose.model("Payment", paymentSchema);

module.exports = Payment;
