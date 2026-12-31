
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Connection
connectDB();

// Home Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Mobile Repair ServiceDesk Backend Running Successfully"
    });
});

// Import Routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");
const receptionistRoutes = require("./routes/receptionistRoutes");
const technicianRoutes = require("./routes/technicianRoutes");
const customerRoutes = require("./routes/customerRoutes");
const mobileRoutes = require("./routes/mobileRoutes");
const repairRoutes = require("./routes/repairRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const sparePartRoutes = require("./routes/sparePartRoutes");
const repairPartRoutes = require("./routes/repairPartRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const invoiceRoutes = require("./routes/invoiceRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const reportRoutes = require("./routes/reportRoutes");

// Connect API Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/receptionist", receptionistRoutes);
app.use("/api/technicians", technicianRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/mobiles", mobileRoutes);
app.use("/api/repairs", repairRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/spareparts", sparePartRoutes);
app.use("/api/repairparts", repairPartRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/reports", reportRoutes);


app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "API Routes Working Successfully"
    });
});
// 404 Error
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API Route Not Found"
    });
});

// Server Start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});
