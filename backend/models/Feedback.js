
const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({

    customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Customer",
        required: true
    },

    repairId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Repair",
        required: true
    },

    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },

    comment: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});

const Feedback = mongoose.model("Feedback", feedbackSchema);

module.exports = Feedback;
