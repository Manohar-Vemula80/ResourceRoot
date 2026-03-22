import Booking from "../Model/Requestbooking.js";
import Equipment from "../Model/Equipment.js";
import User from "../Model/user.js";
import sendEmail from "../utils/sendEmail.js";
import Notification from "../Model/Notification.js";

/* GET → UI READY DATA */
export const getApprovalRequests = async (req, res) => {
  try {
    const bookings = await Booking.find({ status: "Pending" })
      .populate("student")
      .populate("equipment");

    // ✅ FIX: Filter out any bookings where student or equipment is missing (null)
    // This prevents the "Cannot read properties of null (reading 'username')" error
    const formatted = bookings
      .filter((b) => b.student && b.equipment) 
      .map((b) => ({
        id: b._id,
        student: b.student.username, 
        rollNo: b.student.rollNo,
        trustScore: b.student.trustScore,
        equipment: b.equipment.name,
        date: b.date ? new Date(b.date).toLocaleDateString() : "N/A",
        time: b.timeSlot || "09:00 - 11:00",
        purpose: b.purpose || "Not specified"
      }));

    res.json(formatted);
  } catch (error) {
    console.error("Approval Fetch Error:", error);
    res.status(500).json({ message: "Error loading approvals" });
  }
};

/* APPROVE */
export const approveRequest = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("student")
      .populate("equipment");

    if (!booking) {
      return res.status(404).json({ message: "Request not found" });
    }

    // ✅ Status update
    booking.status = "In-Use";
    booking.approvedBy = req.user.id;
    await booking.save();

    // ✅ Equipment unavailable
    await Equipment.findByIdAndUpdate(booking.equipment._id, {
      available: false
    });

    // 🔔 Notification
    await Notification.create({
      user: booking.student._id,
      message: "Your booking has been approved"
    });
    console.log("STUDENT EMAIL:", booking.student.email);
    // ✅ 📧 EMAIL SEND (MAIN PART)
    try {
      await sendEmail(
        booking.student.email,
        "Booking Approved ✅",
        `Hello ${booking.student.username},

Your booking has been APPROVED 🎉

📦 Equipment: ${booking.equipment.name}
📅 Date: ${new Date(booking.date).toLocaleDateString()}
⏰ Time: ${booking.timeSlot}

Status: In-Use

Please handle the equipment carefully.

Thank you!`
      );
    } catch (emailError) {
      console.log("Email failed:", emailError.message);
    }

    res.json({ message: "Request approved & email sent" });

  } catch (error) {
    console.error("Approval error:", error);
    res.status(500).json({ message: "Approval failed" });
  }
};

/* REJECT */
export const rejectRequest = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Request not found" });
    }

    booking.status = "Rejected";
    await booking.save();

    // 🔔 Send Notification
    await Notification.create({
      user: booking.student,
      message: "Your booking has been rejected"
    });

    res.json({ message: "Request rejected" });
  } catch (error) {
    res.status(500).json({ message: "Rejection failed" });
  }
};
export const getHistory = async (req, res) => {
  try {
    // Fetch all that are NOT pending
    const history = await Booking.find({ 
      status: { $in:  ["In-Use", "Returned", "Damaged Returned", "Rejected"] } 
    })
    .populate("student")
    .populate("equipment")
    .sort({ updatedAt: -1 });

    const formatted = history
      .filter((b) => b.student && b.equipment)
      .map((b) => ({
        id: b._id,
        student: b.student.username,
        rollNo: b.student.rollNo,
        equipment: b.equipment.name,
        date: b.date ? new Date(b.date).toLocaleDateString() : "N/A",
        time: b.timeSlot || "N/A",
        status: b.status,
        purpose: b.purpose || "N/A",
        approvedBy: "Faculty Member", // You can expand this with faculty name if stored
        returnDate: b.updatedAt ? new Date(b.updatedAt).toLocaleDateString() : "N/A"
      }));

    res.json(formatted);
  } catch (error) {
    console.error("History Fetch Error:", error);
    res.status(500).json({ message: "Server error fetching history" });
  }
};

export const returnRequest = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Request not found" });
    }

    if (booking.status !== "Approved") {
      return res.status(400).json({ message: "Only approved items can be returned" });
    }

    // ✅ Update status
    booking.status = "Returned";
    await booking.save();

    // ✅ FIX: ensure correct equipment ID
    if (booking.equipment) {
      await Equipment.findByIdAndUpdate(booking.equipment.toString(), {
        available: true
      });
    }

    // ✅ Notification
    await Notification.create({
      user: booking.student,
      message: "Equipment returned successfully"
    });

    res.json({ message: "Item returned successfully" });

  } catch (error) {
    console.error("🔥 RETURN ERROR:", error); // VERY IMPORTANT
    res.status(500).json({ message: error.message });
  }
};