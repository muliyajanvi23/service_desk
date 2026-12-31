
const Feedback = require("../models/Feedback");

// =====================================
// 1. CREATE FEEDBACK
// =====================================
const createFeedback = async (req, res) => {
    try {
        const {
            customerId,
            repairId,
            rating,
            comment
        } = req.body;

        if (!customerId || !repairId || !rating) {
            return res.status(400).json({
                success: false,
                message: "Customer ID, Repair ID and Rating are required"
            });
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({
                success: false,
                message: "Rating must be between 1 and 5"
            });
        }

        const feedback = await Feedback.create({
            customerId,
            repairId,
            rating,
            comment
        });

        res.status(201).json({
            success: true,
            message: "Feedback submitted successfully",
            data: feedback
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// 2. GET ALL FEEDBACK
// =====================================
const getAllFeedback = async (req, res) => {
    try {
        const feedback = await Feedback.find()
            .populate("customerId")
            .populate("repairId")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            total: feedback.length,
            data: feedback
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// 3. GET SINGLE FEEDBACK
// =====================================
const getFeedbackById = async (req, res) => {
    try {
        const feedback = await Feedback.findById(req.params.id)
            .populate("customerId")
            .populate("repairId");

        if (!feedback) {
            return res.status(404).json({
                success: false,
                message: "Feedback not found"
            });
        }

        res.status(200).json({
            success: true,
            data: feedback
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// 4. GET FEEDBACK BY CUSTOMER
// =====================================
const getFeedbackByCustomer = async (req, res) => {
    try {
        const feedback = await Feedback.find({
            customerId: req.params.customerId
        })
            .populate("repairId")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            total: feedback.length,
            data: feedback
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// 5. UPDATE FEEDBACK
// =====================================
const updateFeedback = async (req, res) => {
    try {
        const {
            rating,
            comment
        } = req.body;

        if (
            rating !== undefined &&
            (!Number.isInteger(Number(rating)) ||
             Number(rating) < 1 ||
             Number(rating) > 5)
        ) {
            return res.status(400).json({
                success: false,
                message: "Rating must be between 1 and 5"
            });
        }

        const updateData = {};

        if (rating !== undefined) {
            updateData.rating = rating;
        }

        if (comment !== undefined) {
            updateData.comment = comment;
        }

        const feedback = await Feedback.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!feedback) {
            return res.status(404).json({
                success: false,
                message: "Feedback not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Feedback updated successfully",
            data: feedback
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =====================================
// 6. DELETE FEEDBACK
// =====================================
const deleteFeedback = async (req, res) => {
    try {
        const feedback = await Feedback.findByIdAndDelete(
            req.params.id
        );

        if (!feedback) {
            return res.status(404).json({
                success: false,
                message: "Feedback not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Feedback deleted successfully"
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
    createFeedback,
    getAllFeedback,
    getFeedbackById,
    getFeedbackByCustomer,
    updateFeedback,
    deleteFeedback
};
