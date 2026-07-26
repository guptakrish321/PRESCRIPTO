import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, default: "" },
  subject: { type: String, default: "" },
  message: { type: String, required: true },
  read: { type: Boolean, default: false },
  readAt: { type: Date },
  date: { type: Date, default: Date.now },
});

const contactModel = mongoose.models.contact || mongoose.model("contact", contactSchema);
export default contactModel;