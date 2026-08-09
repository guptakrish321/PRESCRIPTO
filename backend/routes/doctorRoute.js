import express from "express";
import { doctorList, loginDoctor,appointmentsDoctor,appointmentCancel,
  appointmentComplete, doctorDashboard,
  doctorProfile,
  updateDoctorProfile,
  sendDoctorResetOtp,
  resetDoctorPassword,
  approveAppointment, } from "../controllers/doctorController.js";
import authDoctor from "../middlewares/authDoctor.js";

const doctorRouter=express.Router();
doctorRouter.get('/list',doctorList)
doctorRouter.post("/login", loginDoctor);
doctorRouter.post("/send-reset-otp", sendDoctorResetOtp);
doctorRouter.post("/reset-password", resetDoctorPassword);
doctorRouter.get("/appointments", authDoctor, appointmentsDoctor);
doctorRouter.post("/approve-appointment", authDoctor, approveAppointment);
doctorRouter.post("/complete-appointment", authDoctor, appointmentComplete);
doctorRouter.post("/cancel-appointment", authDoctor, appointmentCancel);
doctorRouter.get("/dashboard", authDoctor, doctorDashboard);
doctorRouter.get("/profile", authDoctor, doctorProfile);
doctorRouter.post("/update-profile", authDoctor, updateDoctorProfile);

export default doctorRouter;