import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  resetOtp: { type: String, default: "" },
  resetOtpExpireAt: { type: Number, default: 0 },
}, { minimize: false });

const adminModel = mongoose.models.admin || mongoose.model("admin", adminSchema);

export default adminModel;