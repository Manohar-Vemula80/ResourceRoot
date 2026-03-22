import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const ForgotPassword = () => {

  // ---------------------------------
  // STATE VARIABLES
  // ---------------------------------

  // Stores email entered by user
 
  const [email, setEmail] = useState("");

  // Stores OTP entered by user
  const [otp, setOtp] = useState("");

  // Stores generated OTP (simulating backend)
  const [generatedOtp, setGeneratedOtp] = useState("");

  // Stores new password fields
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Controls UI steps
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // ---------------------------------
  // FUNCTION: SEND OTP
  // ---------------------------------
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/forgot-password",
        { email }
      );

      alert(data.message);
      setOtpSent(true);

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  // ---------------------------------
  // FUNCTION: VERIFY OTP & RESET PASSWORD
  // ---------------------------------
   const handleResetPassword = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/reset-password",
        {
          email,
          otp,
          newPassword
        }
      );

      alert(data.message);
      navigate("/login");

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Password reset failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center 
      bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900">

      {/* GLASS CARD */}
      <div className="w-full max-w-md p-8 rounded-3xl
        bg-white/10 backdrop-blur-xl 
        border border-white/20 shadow-2xl text-white">

        <h2 className="text-2xl font-bold text-center mb-6">
          Forgot Password
        </h2>

        {/* EMAIL + SEND OTP */}
        {!otpSent && (
          <form onSubmit={handleSendOtp} className="space-y-4">

            {/* EMAIL INPUT */}
            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl 
                bg-white/15 border border-white/20 
                placeholder-white/60 text-white
                focus:outline-none focus:ring-2 
                focus:ring-purple-500"
            />

            {/* SEND OTP BUTTON */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl font-semibold
                bg-gradient-to-r from-cyan-400 to-purple-500
                hover:opacity-90 transition"
            >
              Send OTP
            </button>
          </form>
        )}

        {/* OTP + PASSWORD RESET */}
        {otpSent && (
          <form onSubmit={handleResetPassword} className="space-y-4">

            {/* OTP INPUT */}
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl 
                bg-white/15 border border-white/20 
                placeholder-white/60 text-white
                focus:outline-none focus:ring-2 
                focus:ring-purple-500"
            />

            {/* NEW PASSWORD */}
            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl 
                bg-white/15 border border-white/20 
                placeholder-white/60 text-white
                focus:outline-none focus:ring-2 
                focus:ring-purple-500"
            />

            {/* CONFIRM PASSWORD */}
            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl 
                bg-white/15 border border-white/20 
                placeholder-white/60 text-white
                focus:outline-none focus:ring-2 
                focus:ring-purple-500"
            />

            {/* RESET BUTTON */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl font-semibold
                bg-gradient-to-r from-cyan-400 to-purple-500
                hover:opacity-90 transition"
            >
              Verify & Reset Password
            </button>
          </form>
        )}

        {/* BACK TO LOGIN */}
        <p className="text-center text-sm mt-4 text-white/70">
          Remember your password?{" "}
          <Link to="/login" className="hover:text-white">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default ForgotPassword;
