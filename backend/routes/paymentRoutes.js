
const express = require("express");
const router = express.Router();

const {
    createPayment,
    getAllPayments,
    getPaymentById,
    getCustomerPayments,
    updatePaymentStatus,
    deletePayment
} = require("../controllers/paymentController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// =====================================
// 1. CREATE PAYMENT
// =====================================
router.post(
    "/",
    protect,
    authorizeRoles("admin", "receptionist"),
    createPayment
);

// =====================================
// 2. GET ALL PAYMENTS
// =====================================
router.get(
    "/",
    protect,
    authorizeRoles("admin", "receptionist"),
    getAllPayments
);

// =====================================
// 3. GET PAYMENTS BY CUSTOMER
// =====================================
router.get(
    "/customer/:customerId",
    protect,
    getCustomerPayments
);

// =====================================
// 4. GET PAYMENT BY ID
// =====================================
router.get(
    "/:id",
    protect,
    getPaymentById
);

// =====================================
// 5. UPDATE PAYMENT STATUS
// =====================================
router.put(
    "/status/:id",
    protect,
    authorizeRoles("admin", "receptionist"),
    updatePaymentStatus
);

// =====================================
// 6. DELETE PAYMENT
// =====================================
router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deletePayment
);

module.exports = router;
