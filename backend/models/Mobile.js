
const mongoose = require("mongoose");

const mobileSchema = new mongoose.Schema(
    {
        customerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Customer",
            required: true
        },

        brand: {
            type: String,
            required: true
        },

        model: {
            type: String,
            required: true
        },

        imei: {
            type: String,
            required: true,
            unique: true
        },

        image: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Mobile", mobileSchema);
