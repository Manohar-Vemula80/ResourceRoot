import express from "express";
import { createBooking,getMyBookings,cancelBooking } from "../Controller/requestBooking.js";
import { protect } from "../middleware/authmiddleware.js";
import Booking from "../Model/Requestbooking.js";
import roleMiddleware from "../middleware/rolemiddleware.js";

const router = express.Router();

// Student → request booking
router.post("/", protect, createBooking);

router.get(
  "/my",
  protect,
  roleMiddleware("Student"),
  getMyBookings
);

router.get("/:id", protect, async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate("student equipment");
  if (booking) {
    res.json(booking);
  } else {
    res.status(404).json({ message: "Booking not found" });
  }
});

router.delete("/cancel/:id", protect, cancelBooking);


export default router;
// Backend: bookingRoutes.js
