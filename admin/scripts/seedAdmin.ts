import mongoose from "mongoose";
import Admin from "../lib/models/Admin";

async function seed() {
  await mongoose.connect("mongodb://localhost:27017/fitZone");

  await Admin.deleteMany({});

  await Admin.create({
    name: "Super Admin",
    email: "admin@fitzone.com",
    password: "admin123",
    role: "superadmin",
    isActive: true,
  });

  console.log("Admin seeded");
  process.exit(0);
}

seed();