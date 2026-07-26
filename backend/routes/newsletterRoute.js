import express from "express";

import {
  subscribeNewsletter,
  getAllSubscribers,
  getSubscriberCount,
} from "../controllers/newsletterController.js";

const newsletterRouter = express.Router();

// Subscribe to newsletter
newsletterRouter.post("/subscribe", subscribeNewsletter);

// Get all subscribers for Admin Panel
newsletterRouter.get("/all", getAllSubscribers);

// Get real subscriber count
newsletterRouter.get("/count", getSubscriberCount);

export default newsletterRouter;