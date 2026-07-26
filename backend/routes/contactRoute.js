import express from "express";
import { saveContactMessage, getAllMessages, deleteMessage, markAsRead } from "../controllers/contactController.js";
import authAdmin from "../middlewares/authAdmin.js"; // Adjust path to match your admin auth middleware

const contactRouter = express.Router();

// Public route for submit form
contactRouter.post("/send", saveContactMessage);

// Protected admin routes
contactRouter.get("/list", authAdmin, getAllMessages);
contactRouter.delete("/delete/:id", authAdmin, deleteMessage);
contactRouter.put("/read/:id", authAdmin, markAsRead);

export default contactRouter;