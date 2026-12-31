
const mongoose = require("mongoose");

const technicianSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    specialization: {
        type: String,
        required: true
    },

    experience: {
        type: Number,
        required: true
    }

}, {
    timestamps: true
});

const Technician = mongoose.model("Technician", technicianSchema);

module.exports = Technician;
