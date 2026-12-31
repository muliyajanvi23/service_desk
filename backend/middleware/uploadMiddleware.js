
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// =====================================
// CREATE UPLOAD FOLDERS
// =====================================
const mobileDir = path.join(__dirname, "../uploads/mobiles");
const profileDir = path.join(__dirname, "../uploads/profile");

[mobileDir, profileDir].forEach((dir) => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// =====================================
// STORAGE CONFIGURATION
// =====================================
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        if (file.fieldname === "mobileImage") {
            cb(null, mobileDir);
        } else if (file.fieldname === "profileImage") {
            cb(null, profileDir);
        } else {
            cb(new Error("Invalid upload field"), null);
        }
    },

    filename: (req, file, cb) => {
        const uniqueName =
            Date.now() +
            "-" +
            Math.round(Math.random() * 1E9) +
            path.extname(file.originalname).toLowerCase();

        cb(null, uniqueName);
    }
});

// =====================================
// FILE FILTER
// =====================================
const fileFilter = (req, file, cb) => {
    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only JPG, PNG and WEBP images are allowed!"));
    }
};

// =====================================
// MULTER CONFIGURATION
// =====================================
const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

// =====================================
// EXPORT
// =====================================
module.exports = upload;
