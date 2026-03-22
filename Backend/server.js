import express from "express";
import dotenv from "dotenv";
import cors from "cors";

// DB connection
import connectDB from "./db.js";
import user from "./Router/user.js";
import Requestbooking from "./Router/Requestbooking.js";
import Equipment from "./Router/Equipment.js";
import Approval from"./Router/Approval.js";
import student from"./Router/student.js";
import ConditionRoutes from "./Router/conditioncheck.js";
import NotificationRoutes from "./Router/Notification.js";
import AdminRoutes from "./Router/Admin.js";
import FacultyRoutes from "./Router/faculty.js";
import adminRoutes from "./Router/Admin.js";


// Routes
// import authRoutes from "./routes/authRoutes.js";
// (later you will add equipmentRoutes, bookingRoutes, adminRoutes)

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// -----------------------------
// MIDDLEWARE
// -----------------------------
app.use(cors());
app.use(express.json()); // to accept JSON body

// -----------------------------
// ROUTES
// -----------------------------
app.use("/api/auth", user);
app.use("/api/bookings", Requestbooking);
app.use("/api/equipment", Equipment); 
app.use("/api/approval",Approval)
app.use("/api/student", student);
app.use("/api/condition", ConditionRoutes);
app.use("/api/notifications", NotificationRoutes);
app.use("/api/admin", AdminRoutes);
app.use("/api/faculty", FacultyRoutes);
app.use("/api/admin", adminRoutes);

app.put("/api/approval/:id/issue", async (req, res) => {
  const request = await Approval.findById(req.params.id).populate("student");

  request.status = "In-Use";
  await request.save();

  // ✅ EMAIL SEND
  await sendEmail(
    request.student.email,
    "Equipment Issued",
    `Hello ${request.student.name},
    
Your equipment "${request.equipment}" is now IN-USE.

Please return it on time.

Thank you!`
  );

  res.json({ message: "Equipment issued & email sent" });
});

app.put("/api/approval/:id/penalty", async (req, res) => {
  const { penalty } = req.body;

  const request = await Approval.findById(req.params.id).populate("student");

  request.penalty = penalty;
  request.status = "Penalty";
  await request.save();

  // ✅ EMAIL SEND
  await sendEmail(
    request.student.email,
    "Penalty Applied",
    `Hello ${request.student.name},

A penalty of ₹${penalty} has been applied on your equipment "${request.equipment}".

Please clear it as soon as possible.`
  );

  res.json({ message: "Penalty applied & email sent" });
});


// Test route
app.get("/", (req, res) => {
  res.send("ResourceRoot+ API is running...");
});

// -----------------------------
// SERVER LISTEN
// -----------------------------
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
