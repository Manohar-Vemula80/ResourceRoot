import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";   // ✅ centralized axios

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  /* ---------------- INPUT CHANGE ---------------- */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/login", formData);

      const { token, role } = res.data;

      // ✅ Save auth info
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      // ✅ Role-based redirect
      if (role === "admin") navigate("/admin-home");
      else if (role === "faculty") navigate("/faculty-home");
      else navigate("/student-home");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center 
      bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900">

      <div className="w-full max-w-md p-8 rounded-3xl
        bg-white/10 backdrop-blur-xl 
        border border-white/20 shadow-2xl text-white">

        <h1 className="text-3xl font-bold text-center mb-6">
          ResourceRoot Login
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl 
              bg-white/15 border border-white/20 
              placeholder-white/60 text-white"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl 
              bg-white/15 border border-white/20 
              placeholder-white/60 text-white"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold
              bg-gradient-to-r from-cyan-400 to-purple-500"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="flex justify-between text-sm mt-4">
          <Link to="/" className="hover:text-white">
            Register
          </Link>
          <Link to="/forgot" className="hover:text-white">
            Forgot Password?
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Login;
