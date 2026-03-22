import Condition from "../Model/conditioncheck.js";
import Booking from "../Model/Requestbooking.js";
import Equipment from "../Model/Equipment.js";
import User from "../Model/user.js";
import Notification from "../Model/Notification.js"; // ✅ ADD THIS

/* PRE-USE CHECK */
export const preUseCheck = async (req, res) => {
  try {
    const { bookingId, remarks } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    await Equipment.findByIdAndUpdate(booking.equipment, { available: false });

    // ✅ FIXED
    booking.status = "In-Use";
    await booking.save();

    await Condition.create({
      booking: booking._id,
      equipment: booking.equipment,
      faculty: req.user.id,
      type: "pre-use",
      remarks
    });

    res.json({ message: "Equipment issued successfully" });

  } catch (error) {
    console.error("Pre-use Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* POST-USE CHECK */
/* POST-USE CHECK */
export const postUseCheck = async (req, res) => {
  try {
    const { bookingId, remarks, damage } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    await Condition.create({
      booking: booking._id,
      equipment: booking.equipment,
      faculty: req.user.id,
      type: "post-use",
      remarks,
      damage
    });

    // 🔥 STATUS UPDATE
    booking.status = damage ? "Damaged Returned" : "Returned";

    // 🔥 PENALTY LOGIC
    let trustPenalty = 0;
    let fine = 0;
    let issue = "Normal Return";

    if (damage) {
      trustPenalty += 20;
      fine += 500;
      issue = "Damaged Equipment";
    }

    const isLate =
      booking.expectedReturnDate &&
      new Date() > new Date(booking.expectedReturnDate);

    if (isLate) {
      trustPenalty += 20;
      issue = "Late Return";
    }

    // 🔥 STORE PENALTY IN BOOKING
    booking.penalty = fine;
    booking.penaltyStatus = fine > 0 ? "Unpaid" : "Paid";
    booking.issue = issue;

    await booking.save();

    // 🔄 USER UPDATE
    if (trustPenalty > 0 || fine > 0) {
      await User.findByIdAndUpdate(booking.student, {
        $inc: {
          trustScore: -trustPenalty,
          penalty: fine
        }
      });
    }

    // 🔄 EQUIPMENT AVAILABLE
    await Equipment.findByIdAndUpdate(booking.equipment, {
      available: true
    });

    // 🔔 NOTIFICATION
    await Notification.create({
      user: booking.student,
      message:
        damage && isLate
          ? "Damaged & late return. Penalty applied."
          : damage
          ? "Damaged equipment. Penalty applied."
          : isLate
          ? "Late return. Trust score reduced."
          : "Returned successfully."
    });

    res.json({
      message: "Return processed successfully",
      damage,
      isLate
    });

  } catch (error) {
    console.error("Post-use Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("student", "username rollNo")
      .populate("equipment", "name");

    res.json(booking); // 🔥 FULL OBJECT (status included)

  } catch (error) {
    res.status(404).json({ message: "Booking not found" });
  }
};