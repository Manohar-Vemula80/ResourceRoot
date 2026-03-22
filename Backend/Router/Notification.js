import express from "express";
import {protect} from "../middleware/authmiddleware.js";
import roleMiddleware from "../middleware/rolemiddleware.js";
import { getNotifications } from "../Controller/Notification.js";

const router = express.Router();

// Student → get notifications
router.get(
  "/",
  protect,
  roleMiddleware("Student"),
  getNotifications
);

export default router;
