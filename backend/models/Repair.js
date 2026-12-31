
const mongoose = require("mongoose");

const repairSchema = new mongoose.Schema({

    customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Customer",
        required: true
    },

    mobileId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Mobile",
        required: true
    },

    technicianId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Technician",
        required: true
    },

    problem: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    }

}, {
    timestamps: true
});

const Repair = mongoose.model("Repair", repairSchema);

module.exports = Repair;
