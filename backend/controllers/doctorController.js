import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";
import bycrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const changeAvailability = async (req, res) => {
  try {
    const { docId } = req.body;
    const docData = await doctorModel.findById(docId);
    await doctorModel.findByIdAndUpdate(docId, {
      available: !docData.available,
    });
    res.json({ success: true, message: "Availability changed" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const doctorList = async (req, res) => {
  try {
    const doctors = await doctorModel.find({}).select(["-password", "-email"]);

    res.json({ success: true, doctors });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API for doctor Login
const loginDoctor = async (req, res) => {
  try {
    const { email, password } = req.body;
    const doctor = await doctorModel.findOne({ email });

    if (!doctor) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bycrypt.compare(password, doctor.password);

    if (isMatch) {
      const token = jwt.sign({ id: doctor._id }, process.env.JWT_SECRET);
      res.json({ success: true, token });
    } else {
      res.json({ success: false, message: "Invalid credentials" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const appointmentsDoctor = async (req, res) => {
  try {
    const docId = req.docId;
    const appointments = await appointmentModel.find({ docId });

    res.json({ success: true, appointments });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to mark appointment completed for doctor panel
const appointmentComplete = async (req, res) => {
  try {
    const docId = req.docId;
    const { appointmentId } = req.body;
    const appointmentData = await appointmentModel.findById(appointmentId);

    if (appointmentData && appointmentData.docId === docId) {
      await appointmentModel.findByIdAndUpdate(appointmentId, {
        isCompleted: true,
      });
      return res.json({ success: true, message: "Appointment Completed" });
    } else {
      return res.json({ success: false, message: "Mark Failed" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to cancel appointment for doctor panel
const appointmentCancel = async (req, res) => {
  try {
    const docId = req.docId;
    const { appointmentId } = req.body;
    const appointmentData = await appointmentModel.findById(appointmentId);

    if (!appointmentData || appointmentData.docId !== docId) {
      return res.json({ success: false, message: "Cancellation Failed" });
    }

    if (appointmentData.cancelled) {
      return res.json({ success: false, message: "Appointment already cancelled" });
    }

    await appointmentModel.findByIdAndUpdate(appointmentId, {
      cancelled: true,
    });

    // releasing the doctor's slot
    const { slotDate, slotTime } = appointmentData;
    const doctorData = await doctorModel.findById(docId);

    let slots_booked = doctorData.slots_booked;
    if (slots_booked[slotDate]) {
      slots_booked[slotDate] = slots_booked[slotDate].filter(
        (e) => e !== slotTime
      );
      await doctorModel.findByIdAndUpdate(docId, { slots_booked });
    }

    // Notify the patient by email via Resend
    try {
      const { userData, docData } = appointmentData;

      await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: userData.email,
        subject: "Appointment Cancelled - HamroDoctor",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto;">
            <h2>Your Appointment Has Been Cancelled</h2>
            <p>Dear ${userData.name},</p>
            <p>We're sorry to inform you that your appointment has been cancelled by the doctor. Details below:</p>
            <ul>
              <li><strong>Appointment ID:</strong> ${appointmentData._id}</li>
              <li><strong>Doctor Name:</strong> Dr. ${docData.name}</li>
              <li><strong>Speciality:</strong> ${docData.speciality}</li>
              <li><strong>Date:</strong> ${slotDate}</li>
              <li><strong>Time:</strong> ${slotTime}</li>
            </ul>
            <p>Please book another appointment at your convenience. We apologize for the inconvenience.</p>
          </div>
        `,
      });
    } catch (emailError) {
      console.log("Failed to send cancellation email:", emailError.message);
    }

    res.json({ success: true, message: "Appointment Cancelled" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get dashboard data for doctor panel
const doctorDashboard = async (req, res) => {
  try {
    const docId = req.docId;
    const appointments = await appointmentModel.find({ docId });

    let earnings = 0;

    appointments.map((item) => {
      if (item.isCompleted || item.payment) {
        earnings += item.amount;
      }
    });

    let patients = [];

    appointments.map((item) => {
      if (!patients.includes(item.userId)) {
        patients.push(item.userId);
      }
    });

    const dashData = {
      earnings,
      appointments: appointments.length,
      patients: patients.length,
      latestAppointments: appointments.reverse().slice(0, 5),
    };

    res.json({ success: true, dashData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get doctor profile for Doctor panel
const doctorProfile = async (req, res) => {
  try {
    const docId = req.docId;
    const profileData = await doctorModel.findById(docId).select("-password");

    res.json({ success: true, profileData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to update doctor profile data from Doctor panel
const updateDoctorProfile = async (req, res) => {
  try {
    const docId = req.docId;
    const { fees, address, available } = req.body;

    await doctorModel.findByIdAndUpdate(docId, { fees, address, available });

    res.json({ success: true, message: "Profile Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to send doctor password reset OTP via Resend
const sendDoctorResetOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.json({ success: false, message: "Email is required" });
    }

    const doctor = await doctorModel.findOne({ email });
    if (!doctor) {
      return res.json({ success: false, message: "Doctor does not exist" });
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));

    doctor.resetOtp = otp;
    doctor.resetOtpExpireAt = Date.now() + 15 * 60 * 1000; // 15 minutes
    await doctor.save();

    const { error } = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: doctor.email,
      subject: "Password Reset OTP - HamroDoctor",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
          <h2 style="color: #5f6FFF;">HamroDoctor Doctor Portal</h2>
          <p>Your OTP code to reset your account password is:</p>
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

// API to verify OTP and reset doctor password
const resetDoctorPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      return res.json({ success: false, message: "Missing Details" });
    }

    if (newPassword.length < 8) {
      return res.json({ success: false, message: "Enter a strong password" });
    }

    const doctor = await doctorModel.findOne({ email });
    if (!doctor) {
      return res.json({ success: false, message: "Doctor does not exist" });
    }

    if (!doctor.resetOtp || doctor.resetOtp !== otp) {
      return res.json({ success: false, message: "Invalid OTP" });
    }

    if (doctor.resetOtpExpireAt < Date.now()) {
      return res.json({ success: false, message: "OTP has expired" });
    }

    const salt = await bycrypt.genSalt(10);
    const hashedPassword = await bycrypt.hash(newPassword, salt);

    doctor.password = hashedPassword;
    doctor.resetOtp = "";
    doctor.resetOtpExpireAt = 0;
    await doctor.save();

    res.json({ success: true, message: "Password reset successfully" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to approve appointment (doctor confirms booking, triggers email to user via Resend)
const approveAppointment = async (req, res) => {
  try {
    const docId = req.docId;
    const { appointmentId } = req.body;

    const appointmentData = await appointmentModel.findById(appointmentId);

    if (!appointmentData || appointmentData.docId !== docId) {
      return res.json({ success: false, message: "Approval Failed" });
    }

    if (appointmentData.cancelled) {
      return res.json({ success: false, message: "Cannot approve a cancelled appointment" });
    }

    if (appointmentData.isApproved) {
      return res.json({ success: false, message: "Appointment already approved" });
    }

    await appointmentModel.findByIdAndUpdate(appointmentId, { isApproved: true });

    try {
      const { userData, docData, slotDate, slotTime, amount } = appointmentData;

      await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: userData.email,
        subject: "Appointment Confirmed - HamroDoctor",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto;">
            <h2>Your Appointment is Confirmed</h2>
            <p>Dear ${userData.name},</p>
            <p>Good news! Your appointment has been approved by the doctor. Here are your details:</p>
            <ul>
              <li><strong>Appointment ID:</strong> ${appointmentData._id}</li>
              <li><strong>Doctor Name:</strong> Dr. ${docData.name}</li>
              <li><strong>Speciality:</strong> ${docData.speciality}</li>
              <li><strong>Date:</strong> ${slotDate}</li>
              <li><strong>Time:</strong> ${slotTime}</li>
              <li><strong>Fee:</strong> Rs. ${amount}</li>
              <li><strong>Location:</strong> ${docData.address?.line1 || ""} ${docData.address?.line2 || ""}</li>
            </ul>
            <p>See you soon!</p>
          </div>
        `,
      });
    } catch (emailError) {
      console.log("Failed to send approval email:", emailError.message);
    }

    res.json({ success: true, message: "Appointment Approved" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export {
  changeAvailability,
  doctorList,
  loginDoctor,
  appointmentsDoctor,
  appointmentCancel,
  appointmentComplete,
  doctorDashboard,
  doctorProfile,
  updateDoctorProfile,
  sendDoctorResetOtp,
  resetDoctorPassword,
  approveAppointment,
};