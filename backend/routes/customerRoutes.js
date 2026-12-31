
const express = require("express");
const router = express.Router();

const {
    createCustomer,
    getAllCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer
} = require("../controllers/customerController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Create Customer
router.post(
    "/",
    protect,
    authorizeRoles("admin", "receptionist"),
    createCustomer
);

// Get All Customers
router.get(
    "/",
    protect,
    authorizeRoles("admin", "receptionist"),
    getAllCustomers
);

// Get Customer By ID
router.get(
    "/:id",
    protect,
    getCustomerById
);

// Update Customer
router.put(
    "/:id",
    protect,
    authorizeRoles("admin", "receptionist"),
    updateCustomer
);

// Delete Customer
router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteCustomer
);

module.exports = router;
