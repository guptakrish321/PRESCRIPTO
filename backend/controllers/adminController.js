import validator from "validator";
import bcrypt from "bcrypt";
import { v2 as cloudinary } from "cloudinary";
import doctorModel from "../models/doctorModel.js";
import jwt from "jsonwebtoken";
import appointmentModel from "../models/appointmentModel.js";
import userModel from "../models/userModel.js";
import adminModel from "../models/adminModel.js";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// Api for adding doctor
const addDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      speciality,
      degree,
      experience,
      about,
      fees,
      address,
    } = req.body;
    const imageFile = req.file;

    // checking for all data to add doctor
    if (
      !name ||
      !email ||
      !password ||
      !speciality ||
      !degree ||
      !experience ||
      !about ||
      !fees ||
      !address
    ) {
      return res.json({ success: false, message: "Missing Details" });
    }

    // validating email format
    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Please enter a valid email",
      });
    }

    // validating strong password
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Please enter a strong password",
      });
    }

    // hashing doctor password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // upload image to cloudinary
    const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
      resource_type: "image",
    });
    const imageUrl = imageUpload.secure_url;

    const doctorData = {
      name,
      email,
      image: imageUrl,
      password: hashedPassword,
      speciality,
      degree,
      experience,
      about,
      fees,
      address: JSON.parse(address),
      date: Date.now(),
    };

    const newDoctor = new doctorModel(doctorData);
    await newDoctor.save();

    res.json({ success: true, message: "Doctor Added" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API for admin Login
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await adminModel.findOne({ email });
    if (!admin) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: admin._id, role: "admin" }, process.env.JWT_SECRET);
    res.json({ success: true, token });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get all doctors list for admin panel
const allDoctors = async (req, res) => {
  try {
    const doctors = await doctorModel.find({}).select("-password");
    res.json({ success: true, doctors });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get all appointments list
const appointmentsAdmin = async (req, res) => {
  try {
    const appointments = await appointmentModel.find({});
    res.json({ success: true, appointments });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API for appointment cancellation
const appointmentCancel = async (req, res) => {
  try {
    const { appointmentId } = req.body;

    const appointmentData = await appointmentModel.findById(appointmentId);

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

// API to get dashboard data for admin panel
const adminDashboard = async (req, res) => {
  try {
    const doctors = await doctorModel.find({});
    const users = await userModel.find({});
    const appointments = await appointmentModel.find({});

    const dashData = {
      doctors: doctors.length,
      appointments: appointments.length,
      patients: users.length,
      latestAppointments: appointments.reverse().slice(0, 5),
    };

    res.json({ success: true, dashData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to send admin password reset OTP via Resend
const sendAdminResetOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.json({ success: false, message: "Email is required" });
    }

    const admin = await adminModel.findOne({ email });
    if (!admin) {
      return res.json({ success: false, message: "Admin does not exist" });
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));

    admin.resetOtp = otp;
    admin.resetOtpExpireAt = Date.now() + 15 * 60 * 1000; // 15 minutes
    await admin.save();

    const { error } = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: admin.email,
      subject: "Admin Password Reset OTP - HamroDoctor",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
          <h2 style="color: #5f6FFF;">HamroDoctor Admin Panel</h2>
          <p>Your OTP code to reset your admin password is:</p>
          <h1 style="color: #333; letter-spacing: 4px;">${otp}</h1>
          <p>This code is valid for <strong>15 minutes</strong>.</p>
        </div>
      `,
    });

    if (error) {
      console.log('Resend Error:', error);
      return res.json({ success: false, message: error.message });
    }

    res.json({ success: true, message: "OTP sent to admin email" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to verify OTP and reset admin password
const resetAdminPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      return res.json({ success: false, message: "Missing Details" });
    }

    if (newPassword.length < 8) {
      return res.json({ success: false, message: "Enter a strong password" });
    }

    const admin = await adminModel.findOne({ email });
    if (!admin) {
      return res.json({ success: false, message: "Admin does not exist" });
    }

    if (!admin.resetOtp || admin.resetOtp !== otp) {
      return res.json({ success: false, message: "Invalid OTP" });
    }

    if (admin.resetOtpExpireAt < Date.now()) {
      return res.json({ success: false, message: "OTP has expired" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    admin.password = hashedPassword;
    admin.resetOtp = "";
    admin.resetOtpExpireAt = 0;
    await admin.save();

    res.json({ success: true, message: "Admin password reset successfully" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get all cancelled + paid appointments awaiting doctor reassignment
const needsReassignment = async (req, res) => {
  try {
    const appointments = await appointmentModel.find({
      cancelled: true,
      payment: true,
    });

    res.json({ success: true, appointments });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to reassign a cancelled+paid appointment to a new doctor
const reassignAppointment = async (req, res) => {
  try {
    const { appointmentId, newDocId } = req.body;

    const appointmentData = await appointmentModel.findById(appointmentId);
    if (!appointmentData) {
      return res.json({ success: false, message: "Appointment not found" });
    }

    if (!appointmentData.cancelled || !appointmentData.payment) {
      return res.json({ success: false, message: "This appointment is not eligible for reassignment" });
    }

    const newDoctor = await doctorModel.findById(newDocId);
    if (!newDoctor) {
      return res.json({ success: false, message: "Selected doctor not found" });
    }

    if (!newDoctor.available) {
      return res.json({ success: false, message: "Selected doctor is not currently available" });
    }

    const { slotDate, slotTime } = appointmentData;

    let slots_booked = newDoctor.slots_booked;
    if (slots_booked[slotDate] && slots_booked[slotDate].includes(slotTime)) {
      return res.json({ success: false, message: "Selected doctor is already booked at this date/time" });
    }

    // book the slot with the new doctor
    if (slots_booked[slotDate]) {
      slots_booked[slotDate].push(slotTime);
    } else {
      slots_booked[slotDate] = [slotTime];
    }
    await doctorModel.findByIdAndUpdate(newDocId, { slots_booked });

    // build a clean docData snapshot (same pattern as bookAppointment)
    const newDoctorObj = newDoctor.toObject();
    delete newDoctorObj.password;
    delete newDoctorObj.slots_booked;

    await appointmentModel.findByIdAndUpdate(appointmentId, {
      docId: newDocId,
      docData: newDoctorObj,
      cancelled: false,
      isApproved: false,
    });

    // notify the patient via Resend
    try {
      const { userData } = appointmentData;

      await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: userData.email,
        subject: "Your Appointment Has Been Reassigned - HamroDoctor",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto;">
            <h2>Your Appointment Has Been Reassigned</h2>
            <p>Dear ${userData.name},</p>
            <p>Your previous doctor was unable to keep your appointment. Since you already paid, we've reassigned your booking to a new doctor:</p>
            <ul>
              <li><strong>New Doctor:</strong> Dr. ${newDoctor.name}</li>
              <li><strong>Speciality:</strong> ${newDoctor.speciality}</li>
              <li><strong>Date:</strong> ${slotDate}</li>
              <li><strong>Time:</strong> ${slotTime}</li>
            </ul>
            <p>This is pending confirmation from the new doctor — you'll receive another email once they approve it.</p>
          </div>
        `,
      });
    } catch (emailError) {
      console.log("Failed to send reassignment email:", emailError.message);
    }

    res.json({ success: true, message: "Appointment reassigned successfully" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export {
  addDoctor,
  loginAdmin,
  allDoctors,
  appointmentsAdmin,
  appointmentCancel,
  adminDashboard,
  sendAdminResetOtp,
  resetAdminPassword,
  needsReassignment,
  reassignAppointment,
};