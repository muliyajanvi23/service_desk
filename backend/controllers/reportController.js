
const Repair = require("../models/Repair");

// ===============================
// DAILY REPAIR REPORT
// ===============================
const getDailyReport = async (req, res) => {
    try {
        const { date } = req.query;

        const selectedDate = date ? new Date(date) : new Date();

        if (isNaN(selectedDate.getTime())) {
            return res.status(400).json({
                success: false,
                message: "Invalid date"
            });
        }

        const startDate = new Date(selectedDate);
        startDate.setHours(0, 0, 0, 0);

        const endDate = new Date(selectedDate);
        endDate.setHours(23, 59, 59, 999);

        const repairs = await Repair.find({
            createdAt: {
                $gte: startDate,
                $lte: endDate
            }
        })
        .populate("customerId")
        .populate("mobileId")
        .populate("technicianId");

        res.status(200).json({
            success: true,
            reportType: "Daily",
            totalRepairs: repairs.length,
            data: repairs
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ===============================
// MONTHLY REPAIR REPORT
// ===============================
const getMonthlyReport = async (req, res) => {
    try {
        const month = Number(req.query.month);
        const year = Number(req.query.year);

        if (
            !Number.isInteger(month) ||
            month < 1 ||
            month > 12 ||
            !Number.isInteger(year) ||
            year < 2000
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid month and year are required"
            });
        }

        const startDate = new Date(year, month - 1, 1);
        const endDate = new Date(year, month, 1);

        const repairs = await Repair.find({
            createdAt: {
                $gte: startDate,
                $lt: endDate
            }
        })
        .populate("customerId")
        .populate("mobileId")
        .populate("technicianId");

        res.status(200).json({
            success: true,
            reportType: "Monthly",
            month,
            year,
            totalRepairs: repairs.length,
            data: repairs
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ===============================
// YEARLY REPAIR REPORT
// ===============================
const getYearlyReport = async (req, res) => {
    try {
        const year = Number(req.query.year);

        if (!Number.isInteger(year) || year < 2000) {
            return res.status(400).json({
                success: false,
                message: "Valid year is required"
            });
        }

        const startDate = new Date(year, 0, 1);
        const endDate = new Date(year + 1, 0, 1);

        const repairs = await Repair.find({
            createdAt: {
                $gte: startDate,
                $lt: endDate
            }
        })
        .populate("customerId")
        .populate("mobileId")
        .populate("technicianId");

        res.status(200).json({
            success: true,
            reportType: "Yearly",
            year,
            totalRepairs: repairs.length,
            data: repairs
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getDailyReport,
    getMonthlyReport,
    getYearlyReport
};
