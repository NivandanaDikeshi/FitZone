import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema(
  {
    fullName: String,
    email: String,
    phone: String,
    subject: String,
    message: String,
  },
  { timestamps: true }
);

const Contact =
  mongoose.models.Contact ||
  mongoose.model("Contact", ContactSchema);

export default Contact;