import express from "express";
import { addDoctor, loginAdmin, allDoctors, appointmentsAdmin, appointmentCancel, adminDashboard,sendAdminResetOtp, resetAdminPassword , needsReassignment, reassignAppointment} from "../controllers/adminController.js";
import { getAllSubscribers } from "../controllers/newsletterController.js"; // <-- 1. Import controller
import upload from "../middlewares/multer.js";
import authAdmin from "../middlewares/authAdmin.js";
import { changeAvailability } from "../controllers/doctorController.js";

const adminRouter = express.Router();

adminRouter.post("/add-doctor", authAdmin, upload.single("image"), addDoctor);
adminRouter.post("/login", loginAdmin);
adminRouter.post("/all-doctors", authAdmin, allDoctors);
adminRouter.post("/change-availability", authAdmin, changeAvailability);
adminRouter.get("/appointments", authAdmin, appointmentsAdmin);
adminRouter.post("/cancel-appointment", authAdmin, appointmentCancel);
adminRouter.get("/dashboard", authAdmin, adminDashboard);
// No authAdmin here — admin isn't logged in yet, that's the whole point
adminRouter.post("/send-reset-otp", sendAdminResetOtp);
adminRouter.post("/reset-password", resetAdminPassword);
adminRouter.get("/subscribers", authAdmin, getAllSubscribers); 
adminRouter.get("/needs-reassignment", authAdmin, needsReassignment);
adminRouter.post("/reassign-appointment", authAdmin, reassignAppointment);
export default adminRouter;