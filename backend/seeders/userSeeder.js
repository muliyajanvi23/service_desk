
const User = require("../models/User");
const bcrypt = require("bcryptjs");

const userSeeder = async () => {
  try {
    console.log("User Seeder Started...");

    await User.deleteMany({});

    const users = [
      {
        name: "Admin",
        email: "admin@gmail.com",
        password: await bcrypt.hash("admin123", 10),
        role: "admin"
      },
      {
        name: "Rahul Patel",
        email: "rahul@gmail.com",
        password: await bcrypt.hash("receptionist123", 10),
        role: "receptionist"
      },
      {
        name: "Amit Shah",
        email: "amit@gmail.com",
        password: await bcrypt.hash("technician123", 10),
        role: "technician"
      },
      {
        name: "Raj Patel",
        email: "raj@gmail.com",
        password: await bcrypt.hash("customer123", 10),
        role: "customer"
      },
      {
        name: "Priya Shah",
        email: "priya@gmail.com",
        password: await bcrypt.hash("customer234", 10),
        role: "customer"
      }
    ];

    await User.insertMany(users);

    console.log("User Seeder Successfully Completed!");

  } catch (error) {
    console.log("User Seeder Error:", error);
    throw error;
  }
};

module.exports = userSeeder;
