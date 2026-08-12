import validator from "validator";
import bycrypt from "bcrypt";
import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary";
import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";
import crypto from "crypto";
import { Resend } from "resend";

// Initialize Resend with API key
const resend = new Resend(process.env.RESEND_API_KEY);

// API to register user
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.json({ success: false, message: "Missing Details" });
    }

    // validating email format
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "enter a valid email" });
    }

    // validating strong password
    if (password.length < 8) {
      return res.json({ success: false, message: "enter a strong password" });
    }

    // hashing user password
    const salt = await bycrypt.genSalt(10);
    const hashedPassword = await bycrypt.hash(password, salt);

    const userData = {
      name,
      email,
      password: hashedPassword,
    };

    const newUser = new userModel(userData);
    const user = await newUser.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.json({ success: true, token });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API for user login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.json({ success: false, message: "User does not exist" });
    }

    const isMatch = await bycrypt.compare(password, user.password);

    if (isMatch) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
      res.json({ success: true, token });
    } else {
      res.json({ success: false, message: "Invalid credentials" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get user profile data
const getProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const userData = await userModel.findById(userId).select("-password");

    res.json({ success: true, userData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const { name, phone, address, dob, gender } = req.body;
    const imageFile = req.file;

    if (!name || !phone || !dob || !gender) {
      return res.json({ success: false, message: "Data Missing" });
    }

    await userModel.findByIdAndUpdate(userId, {
      name,
      phone,
      address: JSON.parse(address),
      dob,
      gender,
    });

    if (imageFile) {
      const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
        resource_type: "image",
      });

      const imageURL = imageUpload.secure_url;

      await userModel.findByIdAndUpdate(userId, {
        image: imageURL,
      });
    }

    res.json({
      success: true,
      message: "Profile Updated",
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// API to book appointment
const bookAppointment = async (req, res) => {
  try {
    const userId = req.userId;
    const { docId, slotDate, slotTime } = req.body;

    const docData = await doctorModel.findById(docId).select("-password");

    if (!docData.available) {
      return res.json({ success: false, message: "Doctor not available" });
    }

    let slots_booked = docData.slots_booked;

    // checking for slot availability
    if (slots_booked[slotDate]) {
      if (slots_booked[slotDate].includes(slotTime)) {
        return res.json({ success: false, message: "Slot not available" });
      } else {
        slots_booked[slotDate].push(slotTime);
      }
    } else {
      slots_booked[slotDate] = [];
      slots_booked[slotDate].push(slotTime);
    }

    const userData = await userModel.findById(userId).select("-password");

    delete docData.slots_booked;

    const appointmentData = {
      userId,
      docId,
      userData,
      docData,
      amount: docData.fees,
      slotTime,
      slotDate,
      date: Date.now(),
    };

    const newAppointment = new appointmentModel(appointmentData);
    await newAppointment.save();

    // save new slots data in docData
    await doctorModel.findByIdAndUpdate(docId, { slots_booked });

    res.json({ success: true, message: "Appointment Booked" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get user appointments for frontend my-appointments page
const listAppointment = async (req, res) => {
  try {
    const userId = req.userId;
    const appointments = await appointmentModel.find({ userId });

    res.json({ success: true, appointments });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const cancelAppointment = async (req, res) => {
  try {
    const userId = req.userId;
    const { appointmentId } = req.body;

    const appointmentData = await appointmentModel.findById(appointmentId);

    // verify appointment user
    if (appointmentData.userId !== userId) {
      return res.json({ success: false, message: "Unauthorized action" });
    }

    await appointmentModel.findByIdAndUpdate(appointmentId, {
      cancelled: true,
    });

    // releasing doctor slot
    const { docId, slotDate, slotTime } = appointmentData;
    const doctorData = await doctorModel.findById(docId);

    let slots_booked = doctorData.slots_booked;

    slots_booked[slotDate] = slots_booked[slotDate].filter(
      (e) => e !== slotTime
    );

    await doctorModel.findByIdAndUpdate(docId, { slots_booked });

    res.json({ success: true, message: "Appointment Cancelled" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Helper function to generate HMAC-SHA256 signature dynamically for eSewa v2
const generateEsewaSignature = (fields, secretKey) => {
  const signedFieldNames = fields.signed_field_names.split(',');
  const messageParts = signedFieldNames.map(field => `${field}=${fields[field]}`);
  const message = messageParts.join(',');

  const hmac = crypto.createHmac('sha256', secretKey);
  hmac.update(message);
  return hmac.digest('base64');
};

// API to initiate eSewa payment
const paymentEsewa = async (req, res) => {
  try {
    const { appointmentId } = req.body;
    const appointmentData = await appointmentModel.findById(appointmentId);

    if (!appointmentData || appointmentData.cancelled) {
      return res.json({
        success: false,
        message: "Appointment Cancelled or not found",
      });
    }

    const amountStr = appointmentData.amount.toFixed(2);
    const transactionUuid = `${appointmentId}-${Date.now()}`;

    await appointmentModel.findByIdAndUpdate(appointmentId, { transactionUuid });

    const signedFieldNames = "total_amount,transaction_uuid,product_code";
    
    const signaturePayload = {
      total_amount: amountStr,
      transaction_uuid: transactionUuid,
      product_code: process.env.ESEWA_PRODUCT_CODE,
      signed_field_names: signedFieldNames
    };

    const signature = generateEsewaSignature(signaturePayload, process.env.ESEWA_SECRET_KEY);

    const formData = {
      amount: amountStr,
      tax_amount: "0.00",
      total_amount: amountStr,
      transaction_uuid: transactionUuid,
      product_code: process.env.ESEWA_PRODUCT_CODE,
      product_service_charge: "0.00",
      product_delivery_charge: "0.00",
      success_url: `${process.env.BACKEND_URL}/api/user/verify-esewa`,
      failure_url: `${process.env.FRONTEND_URL}/my-appointments?status=failed`,
      signed_field_names: signedFieldNames,
      signature: signature,
      esewa_payment_url: process.env.ESEWA_URL
    };

    res.json({ success: true, formData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to verify eSewa payment redirect callback
const verifyEsewa = async (req, res) => {
  try {
    const data = req.body?.data || req.query?.data;

    if (!data) {
      return res.redirect(`${process.env.FRONTEND_URL}/my-appointments?status=failed`);
    }

    let decodedData;
    try {
      decodedData = JSON.parse(Buffer.from(data, 'base64').toString('utf-8'));
    } catch (e) {
      decodedData = typeof data === 'string' ? JSON.parse(data) : data;
    }

    const { transaction_uuid, signature, signed_field_names, status } = decodedData;

    if (!transaction_uuid || !signature || !signed_field_names) {
      return res.redirect(`${process.env.FRONTEND_URL}/my-appointments?status=failed`);
    }

    const expectedSignature = generateEsewaSignature(decodedData, process.env.ESEWA_SECRET_KEY);

    if (expectedSignature === signature && status === 'COMPLETE') {
      const appointmentId = transaction_uuid.split('-')[0];
      await appointmentModel.findByIdAndUpdate(appointmentId, { payment: true });
      return res.redirect(`${process.env.FRONTEND_URL}/my-appointments?status=success`);
    } else {
      return res.redirect(`${process.env.FRONTEND_URL}/my-appointments?status=failed`);
    }
  } catch (error) {
    console.log(error);
    return res.redirect(`${process.env.FRONTEND_URL}/my-appointments?status=failed`);
  }
};

// API to send password reset OTP using Resend API
const sendResetOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.json({ success: false, message: "Email is required" });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User does not exist" });
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));

    // Also fixed bug: resetOtpExpireAt set to 15 minutes instead of 2 minutes
    user.resetOtp = otp;
    user.resetOtpExpireAt = Date.now() + 15 * 60 * 1000;
    await user.save();

    const { data, error } = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: user.email,
      subject: 'Password Reset OTP - HamroDoctor',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
          <h2 style="color: #5f6FFF;">HamroDoctor Password Reset</h2>
          <p>Your OTP code to reset your password is:</p>
          <h1 style="color: #333; letter-spacing: 4px;">${otp}</h1>
          <p>This code is valid for <strong>15 minutes</strong>.</p>
        </div>
      `,
    });

    if (error) {
      console.log('Resend Error:', error);
      return res.json({ success: false, message: error.message });
    }

    res.json({ success: true, message: "OTP sent to your email" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to verify OTP and reset password
const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      return res.json({ success: false, message: "Missing Details" });
    }

    if (newPassword.length < 8) {
      return res.json({ success: false, message: "Enter a strong password" });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User does not exist" });
    }

    if (!user.resetOtp || user.resetOtp !== otp) {
      return res.json({ success: false, message: "Invalid OTP" });
    }

    if (user.resetOtpExpireAt < Date.now()) {
      return res.json({ success: false, message: "OTP has expired" });
    }

    const salt = await bycrypt.genSalt(10);
    const hashedPassword = await bycrypt.hash(newPassword, salt);

    user.password = hashedPassword;
    user.resetOtp = "";
    user.resetOtpExpireAt = 0;
    await user.save();

    res.json({ success: true, message: "Password reset successfully" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export { 
  registerUser, 
  loginUser, 
  getProfile, 
  updateProfile, 
  bookAppointment, 
  listAppointment, 
  cancelAppointment, 
  paymentEsewa, 
  verifyEsewa,
  sendResetOtp,
  resetPassword
};