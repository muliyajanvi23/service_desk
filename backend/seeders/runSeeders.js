
const mongoose = require("mongoose");
require("dotenv").config();

const userSeeder = require("./userSeeder");

const runSeeders = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully");

    await userSeeder();

    console.log("All Seeders Completed!");

    await mongoose.connection.close();
    process.exit(0);

  } catch (error) {
    console.log("Seeder Error:", error);

    await mongoose.connection.close();
    process.exit(1);
  }
};

runSeeders();
