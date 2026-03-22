import express from "express";
import { registerUser,loginUser,sendResetOtp,resetPassword ,getUserProfile} from "../Controller/user.js";
import { protect } from "../middleware/authmiddleware.js";

const router = express.Router();

// Register user
router.post("/register", registerUser);
router.post("/login", loginUser);

router.post("/forgot-password", sendResetOtp);
router.post("/reset-password", resetPassword);

router.get("/profile", protect, getUserProfile);

export default router;
