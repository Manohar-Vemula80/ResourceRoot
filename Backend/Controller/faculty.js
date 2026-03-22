import Booking from "../Model/Requestbooking.js";
import User from "../Model/user.js";

export const getFacultyHome = async (req, res) => {
  try {
    const facultyId = req.user.id;

    const faculty = await User.findById(facultyId);

    if (!faculty || faculty.role !== "Faculty") {
      return res.status(403).json({ message: "Access denied" });
    }

    const pendingRequests = await Booking.countDocuments({
      status: "Pending"
    });

    const equipmentIssued = await Booking.countDocuments({
      status: { $in: ["Approved", "In-Use"] }
    });

    const returnsToday = await Booking.countDocuments({
      status: "Approved",
      returnDate: { $lte: new Date() }
    });

    const requests = await Booking.find({ status: "Pending" })
  .populate("student", "username")
  .populate("equipment", "name")
  .limit(3)
  .sort({ createdAt: -1 });

const pendingList = requests
  .filter((r) => r.student && r.equipment) // ✅ Step 1: Filter out broken links
  .map((r) => ({
    id: r._id,
    student: [r.student.username], // ✅ Step 2: Now this is safe
    equipment: r.equipment.name,
    date: r.date,
    time: r.timeSlot
  }));

    res.json({
      faculty: {
        name: faculty.username,
        role: faculty.role
      },
      stats: {
        pendingRequests,
        equipmentIssued,
        returnsToday
      },
      pendingRequests: pendingList
    });

  } catch (error) {
    console.error("Faculty Home Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
