import User from "../Model/user.js";
import Equipment from "../Model/Equipment.js";
import Booking from "../Model/Requestbooking.js";

export const getAdminDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalStudents = await User.countDocuments({
      role: { $in: ["Student", "student"] }
    });

    const totalFaculty = await User.countDocuments({
      role: { $in: ["Faculty", "faculty"] }
    });

    const totalEquipment = await Equipment.countDocuments();
    const availableEquipment = await Equipment.countDocuments({ available: true });

    const activeBookings = await Booking.countDocuments({
      status: { $in: ["Pending", "Approved"] }
    });

    const completedBookings = await Booking.countDocuments({
      status: { $in: ["Completed", "Returned"] }
    });

    res.json({
      totalUsers,
      students: totalStudents,
      faculty: totalFaculty,
      bookings: activeBookings + completedBookings,
      pending: activeBookings,
      equipment: totalEquipment,
      available: availableEquipment
    });

  } catch (error) {
    console.error("Admin Dashboard Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    console.error("Users Error:", error);
    res.status(500).json({ message: "Error fetching users" });
  }
};

export const restrictUser = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, {
      status: "Restricted",
    });

    res.json({ message: "User restricted" });
  } catch (err) {
    res.status(500).json({ message: "Error restricting user" });
  }
};

// 🔒 SUSPEND USER
// ===============================
export const suspendUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { status: "Suspended" },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "User suspended successfully",
      user,
    });
  } catch (error) {
    console.error("Suspend Error:", error);
    res.status(500).json({ message: "Error suspending user" });
  }
};

// ===============================
// ✅ ACTIVATE USER
// ===============================
export const activateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { status: "Active" },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "User activated successfully",
      user,
    });
  } catch (error) {
    console.error("Activate Error:", error);
    res.status(500).json({ message: "Error activating user" });
  }
};
// import Booking from "../Model/Requestbooking.js";

// ===============================
// 📋 GET PENALTY LOGS
// ===============================
export const getPenaltyLogs = async (req, res) => {
  try {
    const logs = await Booking.find({
      penalty: { $gt: 0 }
    })
      .populate("student", "username rollNo")
      .populate("equipment", "name")
      .sort({ createdAt: -1 });

    const formatted = logs.map((b) => ({
      id: b._id,
      user: b.student?.username,
      rollNo: b.student?.rollNo,
      equipment: b.equipment?.name,
      issue: b.issue,
      penalty: b.penalty,
      status: b.penaltyStatus,
      date: new Date(b.createdAt).toLocaleDateString()
    }));

    res.json(formatted);
  } catch (error) {
    console.error("Penalty Logs Error:", error);
    res.status(500).json({ message: "Error fetching logs" });
  }
};

// ===============================
// ✅ MARK AS PAID
// ===============================
export const markPenaltyPaid = async (req, res) => {
  try {
    await Booking.findByIdAndUpdate(req.params.id, {
      penaltyStatus: "Paid"
    });

    res.json({ message: "Marked as paid" });
  } catch (error) {
    res.status(500).json({ message: "Error updating penalty" });
  }
};

// ===============================
// ❌ WAIVE PENALTY
// ===============================
export const waivePenalty = async (req, res) => {
  try {
    await Booking.findByIdAndUpdate(req.params.id, {
      penalty: 0,
      penaltyStatus: "Paid"
    });

    res.json({ message: "Penalty waived" });
  } catch (error) {
    res.status(500).json({ message: "Error waiving penalty" });
  }
};

export const getAdminStats = async (req, res) => {
  try {
    const equipmentManaged = await Equipment.countDocuments();
    const usersManaged = await User.countDocuments();

    const penaltiesResolved = await Booking.countDocuments({
      penalty: { $gt: 0 },
      penaltyStatus: "Paid"
    });

    res.json({
      equipmentManaged,
      usersManaged,
      penaltiesResolved
    });

  } catch (error) {
    console.error("Admin Stats Error:", error);
    res.status(500).json({ message: "Error fetching stats" });
  }
};

