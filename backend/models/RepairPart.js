
const mongoose = require("mongoose");

const repairPartSchema = new mongoose.Schema({

    repairId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Repair",
        required: true
    },

    sparePartId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SparePart",
        required: true
    },

    quantity: {
        type: Number,
        required: true,
        min: 1
    },

    totalPrice: {
        type: Number,
        required: true,
        min: 0
    }

}, {
    timestamps: true
});

const RepairPart = mongoose.model("RepairPart", repairPartSchema);

module.exports = RepairPart;
