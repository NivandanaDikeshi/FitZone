const mongoose = require("mongoose");
const Admin = require("../lib/models/Admin");

async function seed() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/fitZone");

    const exists = await Admin.findOne({ email: "admin@fitzone.com" });

    if (exists) {
      console.log("Admin already exists");
      process.exit();
    }

    await Admin.create({
      name: "Admin",
      email: "admin@fitzone.com",
      password: "admin123",
      role: "admin",
    });

    console.log("Admin seeded successfully");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();