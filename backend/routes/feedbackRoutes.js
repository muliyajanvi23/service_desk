
const express = require("express");
const router = express.Router();

const {
    createFeedback,
    getAllFeedback,
    getFeedbackById,
    getFeedbackByCustomer,
    updateFeedback,
    deleteFeedback
} = require("../controllers/feedbackController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Create Feedback
router.post(
    "/",
    protect,
    authorizeRoles("customer"),
    createFeedback
);

// Get All Feedback
router.get(
    "/",
    protect,
    authorizeRoles("admin", "receptionist"),
    getAllFeedback
);

// Get Feedback By Customer
router.get(
    "/customer/:customerId",
    protect,
    getFeedbackByCustomer
);

// Get Feedback By ID
router.get(
    "/:id",
    protect,
    getFeedbackById
);

// Update Feedback
router.put(
    "/:id",
    protect,
    updateFeedback
);

// Delete Feedback
router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteFeedback
);

module.exports = router;
