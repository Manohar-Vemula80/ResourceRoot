import Booking from "../Model/Requestbooking.js";
import Equipment from "../Model/Equipment.js";
import User from "../Model/user.js";

export const getStudentHome = async (req, res) => {
  try {
    const studentId = req.user.id;

    // Student info
    const student = await User.findById(studentId);

    // Booking counts
    const activeBookings = await Booking.countDocuments({
      student: studentId,
      status: "Approved"
    });

    const pendingRequests = await Booking.countDocuments({
      student: studentId,
      status: "Pending"
    });

    // Top 3 equipment
    const equipment = await Equipment.find().limit(3);

    const equipmentList = equipment.map((e) => ({
      id: e._id,
      name: e.name,
      category: e.category,
      status: e.available ? "Available" : "Booked"
    }));

    res.json({
      student: {
        name: student.username,
        trustScore: student.trustScore,
        activeBookings,
        pendingRequests
      },
      equipmentList
    });

  } catch (error) {
    console.error("Student Home Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
