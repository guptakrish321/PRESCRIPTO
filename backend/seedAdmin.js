import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import adminModel from "./models/adminModel.js";

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/prescripto`);

    const email = "krishgupta1556@gmail.com"; // change this to what you want
    const plainPassword = "admin@123"; // change this to what you want

    const existing = await adminModel.findOne({ email });
    if (existing) {
      console.log("Admin already exists");
      process.exit();
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(plainPassword, salt);

    await adminModel.create({ email, password: hashedPassword });
    console.log("Admin created successfully:", email);
    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

seedAdmin();