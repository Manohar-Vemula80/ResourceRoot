import User from "../Model/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import sendEmail from "../utils/sendEmail.js";

// -----------------------------
// REGISTER USER CONTROLLER
// -----------------------------
export const registerUser = async (req, res) => {
  try {
    const {
      username,
      rollNo,
      email,
      password,
      role,
      department,
      assignedLab,
      experience,
      accessLevel
    } = req.body;

    // -----------------------------
    // BASIC VALIDATION
    // -----------------------------
    if (!username || !rollNo || !email || !password || !role) {
      return res.status(400).json({
        message: "All required fields must be filled"
      });
    }

    // -----------------------------
    // CHECK IF USER EXISTS
    // -----------------------------
    const existingUser = await User.findOne({
      $or: [{ email }, { rollNo }]
    });

    if (existingUser) {
      return res.status(409).json({
        message: "User already exists"
      });
    }

    // -----------------------------
    // HASH PASSWORD
    // -----------------------------
    const hashedPassword = await bcrypt.hash(password, 10);

    // -----------------------------
    // BUILD USER DATA
    // -----------------------------
    const userData = {
      username,
      rollNo,
      email,
      password: hashedPassword,
      role
    };

    // Faculty extra data
    if (role === "Faculty") {
      userData.department = department;
      userData.assignedLab = assignedLab;
      userData.experience = experience;
    }

    // Admin extra data
    if (role === "Admin") {
      userData.department = department;
      userData.accessLevel = accessLevel;
    }

    // -----------------------------
    // SAVE USER
    // -----------------------------
    const user = await User.create(userData);

    // -----------------------------
    // RESPONSE
    // -----------------------------
    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        username: user.username,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Register Error:", error.message);
    res.status(500).json({
      message: "Server error during registration"
    });
  }
};

// -----------------------------
// LOGIN USER CONTROLLER
// -----------------------------
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body; // 🔥 role REMOVED

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials"
      });
    }

    if (user.status === "Suspended") {
      return res.status(403).json({
        message: "Account suspended. Contact admin."
      });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      role: user.role.toLowerCase(), // ✅ frontend-ready
    });

  } catch (error) {
    console.error("Login Error:", error.message);
    res.status(500).json({
      message: "Server error during login"
    });
  }
};



// ---------------------------------
// VERIFY OTP & RESET PASSWORD
// ---------------------------------
export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check OTP expiry
    if (!user.resetOtp || user.resetOtpExpiry < Date.now()) {
      return res.status(400).json({
        message: "OTP expired or invalid"
      });
    }

    // Hash entered OTP
    const hashedOtp = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    if (hashedOtp !== user.resetOtp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);

    // Clear OTP fields
    user.resetOtp = undefined;
    user.resetOtpExpiry = undefined;

    await user.save();

    res.status(200).json({
      message: "Password reset successful"
    });

  } catch (error) {
    console.error("Reset Password Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

export const sendResetOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Hash OTP
    const hashedOtp = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    // Save OTP + expiry
    user.resetOtp = hashedOtp;
    user.resetOtpExpiry = Date.now() + 10 * 60 * 1000;
    await user.save();

    // 📧 Send Email
    await sendEmail({
      to: email,
      subject: "Password Reset OTP - ResourcesRoot",
      text: `Your OTP is ${otp}. It is valid for 10 minutes.`,
      html: `
        <div style="font-family: Arial">
          <h2>ResourcesRoot Password Reset</h2>
          <p>Your OTP is:</p>
          <h1 style="color:#6b21a8">${otp}</h1>
          <p>This OTP is valid for <b>10 minutes</b>.</p>
        </div>
      `
    });

    res.status(200).json({
      message: "OTP sent to your registered email"
    });

  } catch (error) {
    console.error("Send OTP Error:", error.message);
    res.status(500).json({ message: "Failed to send OTP" });
  }
};

// Add this to Controller/user.js
export const getUserProfile = async (req, res) => {
  try {
    // req.user.id is coming from your 'protect' middleware
    const user = await User.findById(req.user.id).select("-password");
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};