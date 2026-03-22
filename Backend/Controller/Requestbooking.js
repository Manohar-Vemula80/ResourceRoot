import mongoose from "mongoose";
import Booking from "../Model/Requestbooking.js";
import Equipment from "../Model/Equipment.js";

// -----------------------------
// CREATE BOOKING REQUEST
// -----------------------------
export const createBooking = async (req, res) => {
  try {
    const { equipmentId, date, timeSlot, expectedReturnDate, purpose } = req.body;

    if (!mongoose.Types.ObjectId.isValid(equipmentId)) {
      return res.status(400).json({ 
        message: "Invalid Equipment ID format. Please select from the list." 
      });
    }

    // 1. Validate all fields are present
    if (!equipmentId || !date || !timeSlot || !expectedReturnDate || !purpose) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 2. Verify the equipment exists in MongoDB
    const equipment = await Equipment.findById(equipmentId);
    if (!equipment) {
      return res.status(404).json({ message: "Selected equipment not found in database" });
    }

    // 3. Create the booking with the authenticated user's ID
    const booking = await Booking.create({
      student: req.user.id, // Provided by your protect middleware
      equipment: equipmentId,
      date,
      timeSlot,
      expectedReturnDate: new Date(expectedReturnDate), // Ensure it's a Date object
      purpose,
      status: "Pending"
    });

    res.status(201).json({ message: "Booking request submitted", booking });

  } catch (error) {
    console.error("Create Booking Error:", error.message);
    res.status(500).json({ message: "Internal Server Error: check ID formats" });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const studentId = req.user.id;

    const bookings = await Booking.find({ student: studentId })
      .populate("equipment", "name category")
      .sort({ createdAt: -1 });

    // ✅ Ensure we only map if equipment exists to prevent null errors
    const formattedBookings = bookings
      .filter(b => b.equipment) 
      .map((b) => ({
        id: b._id,
        equipment: b.equipment.name,
        category: b.equipment.category,
        date: b.date,
        timeSlot: b.timeSlot,
        purpose: b.purpose,
        status: b.status
      }));

    // ✅ Always return an array [ ]
    res.json(formattedBookings); 
  } catch (error) {
    console.error("My Bookings Error:", error);
    res.status(500).json([]); // Return empty array on error to prevent frontend crash
  }
};

// -----------------------------
// CANCEL/DELETE BOOKING REQUEST
// -----------------------------
export const cancelBooking = async (req, res) => {
  try {
    const bookingId = req.params.id;
    const userId = req.user.id; // From your protect middleware

    // 1. Find the booking
    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // 2. Security Check: Ensure the user owns this booking
    if (booking.student.toString() !== userId) {
      return res.status(403).json({ message: "You are not authorized to cancel this booking" });
    }

    // 3. Optional: Only allow cancellation if status is "Pending"
    if (booking.status !== "Pending") {
      return res.status(400).json({ message: "Only pending requests can be cancelled" });
    }

    // 4. Delete the booking
    await Booking.findByIdAndDelete(bookingId);

    res.status(200).json({ message: "Booking cancelled successfully" });
  } catch (error) {
    console.error("Cancel Booking Error:", error.message);
    res.status(500).json({ message: "Server Error while cancelling booking" });
  }
};

// controllers/bookingController.js
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("student", "username rollNo")
      .populate("equipment", "name category");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json(booking); // ✅ full object bhejo (status included)
    
  } catch (error) {
    console.error("Fetch booking error:", error);
    res.status(500).json({ message: "Server error" });
  }
};