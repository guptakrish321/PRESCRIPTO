import express from "express";
import { 
  registerUser, 
  loginUser, 
  getProfile, 
  updateProfile, 
  bookAppointment, 
  listAppointment, 
  cancelAppointment, 
  paymentEsewa, 
  verifyEsewa ,
  sendResetOtp,
  resetPassword
} from "../controllers/userController.js";
import authUser from "../middlewares/authUser.js";
import upload from "../middlewares/multer.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.get("/get-profile", authUser, getProfile);

userRouter.post(
  "/update-profile",
  upload.single("image"),
  authUser,
  updateProfile
);

userRouter.post("/book-appointment", authUser, bookAppointment);
userRouter.get("/appointments", authUser, listAppointment);
userRouter.post("/cancel-appointment", authUser, cancelAppointment);

// eSewa payment routes
userRouter.post("/payment-esewa", authUser, paymentEsewa);
userRouter.get("/verify-esewa", verifyEsewa);
userRouter.post("/verify-esewa", verifyEsewa);

// Forgot password routes
userRouter.post("/send-reset-otp", sendResetOtp);
userRouter.post("/reset-password", resetPassword);


export default userRouter;