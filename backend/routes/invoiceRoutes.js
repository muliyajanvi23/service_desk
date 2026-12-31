
const express = require("express");
const router = express.Router();

const {
    createInvoice,
    getAllInvoices,
    getInvoiceById,
    getInvoiceByRepairId,
    updateInvoice,
    deleteInvoice
} = require("../controllers/invoiceController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// =====================================
// CREATE INVOICE
// =====================================
router.post(
    "/",
    protect,
    authorizeRoles("admin", "receptionist"),
    createInvoice
);

// =====================================
// GET ALL INVOICES
// =====================================
router.get(
    "/",
    protect,
    authorizeRoles("admin", "receptionist"),
    getAllInvoices
);

// =====================================
// GET INVOICE BY REPAIR ID
// =====================================
router.get(
    "/repair/:repairId",
    protect,
    getInvoiceByRepairId
);

// =====================================
// GET INVOICE BY ID
// =====================================
router.get(
    "/:id",
    protect,
    getInvoiceById
);

// =====================================
// UPDATE INVOICE
// =====================================
router.put(
    "/:id",
    protect,
    authorizeRoles("admin", "receptionist"),
    updateInvoice
);

// =====================================
// DELETE INVOICE
// =====================================
router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteInvoice
);

module.exports = router;
