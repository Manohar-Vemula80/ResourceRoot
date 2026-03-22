import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    rollNo: "",
    role: "Student",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };



  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          username: formData.username,
          rollNo: formData.rollNo,
          email: formData.email,
          password: formData.password,
          role: formData.role,
          department: formData.department,
          assignedLab: formData.assignedLab,
          experience: formData.experience,
          accessLevel: formData.accessLevel
        }
      );

      alert(data.message);
      navigate("/login");

    } catch (error) {
      console.error(error);
      if (error.response?.status === 409) {
        alert("User already exists. Please login instead.");
        navigate("/login");
      } else {
        alert(error.response?.data?.message || "Registration failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900 relative overflow-hidden">

      {/* Background blur blobs */}
      <div className="absolute w-96 h-96 bg-purple-500/30 rounded-full blur-3xl top-10 left-10 animate-pulse"></div>
      <div className="absolute w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl bottom-10 right-10 animate-pulse"></div>

      {/* Glass Card */}
      <div className="relative z-10 w-full max-w-md p-8 rounded-3xl
          bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl text-white">

        {/* Logo */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-500 flex items-center justify-center mb-3 text-xl">
            🌐
          </div>
          <h1 className="text-3xl font-bold">ResourcesRoot</h1>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="username"
            placeholder="Username"
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/15 backdrop-blur-md
                border border-white/20 placeholder-white/60 text-white
                focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="text"
            name="rollNo"
            placeholder="Roll Number"
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/15 backdrop-blur-md
                border border-white/20 placeholder-white/60
                focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/15 backdrop-blur-md
                border border-white/20 placeholder-white/60 text-white
                focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/15 backdrop-blur-md
                        border border-white/20 text-white
                        focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option className="text-black">Student</option>
            <option className="text-black">Faculty</option>
            <option className="text-black">Admin</option>
          </select>

          {formData.role === "Faculty" && (
            <div className="space-y-4">

              <input
                type="text"
                name="department"
                placeholder="Department (e.g. Electronics & Communication)"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/15
                            border border-white/20 text-white placeholder-white/60"
              />

              <input
                type="text"
                name="assignedLab"
                placeholder="Assigned Lab (e.g. Electronics Lab - 2)"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/15
                            border border-white/20 text-white placeholder-white/60"
              />

              <input
                type="text"
                name="experience"
                placeholder="Experience (e.g. 8 Years)"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/15
                            border border-white/20 text-white placeholder-white/60"
              />
            </div>
          )}

          {formData.role === "Admin" && (
            <div className="space-y-4">

              <input
                type="text"
                name="department"
                placeholder="Department (e.g. IT Services)"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/15
                            border border-white/20 text-white placeholder-white/60"
              />

              <input
                type="text"
                name="accessLevel"
                placeholder="Access Level (e.g. Full System Access)"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/15
                            border border-white/20 text-white placeholder-white/60"
              />
            </div>
          )}




          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/15 backdrop-blur-md
                border border-white/20 placeholder-white/60 text-white
                focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/15 backdrop-blur-md
                border border-white/20 placeholder-white/60 text-white
                focus:outline-none focus:ring-2 focus:ring-purple-500"
          />


          <button
            type="submit"
            className="w-full mt-4 py-3 rounded-xl font-semibold
                bg-gradient-to-r from-cyan-400 to-purple-500
                hover:opacity-90 transition"
          >
            Sign Up
          </button>
        </form>

        {/* Footer */}
        <div className="flex justify-between text-sm text-white/70 mt-4">
          <Link to="/login" className="hover:text-white">
            Login
          </Link>
          <Link to="/forgot" className="hover:text-white">
            Forgot Password?
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Register;
