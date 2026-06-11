const mongoose = require("mongoose");
const Admin = require("../lib/models/Admin").default;

async function run() {
  try {
    await mongoose.connect("mongodb://localhost:27017/fitZone");

    console.log("Connected");

    await Admin.deleteMany({});

    await Admin.create({
      name: "Admin",
      email: "admin@fitzone.com",
      password: "admin123",
      role: "superadmin",
      isActive: true,
    });

    console.log("Admin created successfully");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();