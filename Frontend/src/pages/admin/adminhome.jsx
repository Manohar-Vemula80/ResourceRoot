import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminHome = () => {
  const [stats, setStats] = useState({});
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const fetchStats = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/admin/dashboard",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setStats(res.data);
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="flex min-h-screen">

      {/* 🔥 SIDEBAR (ROUTING BASED) */}
      <div className="w-64 bg-gray-900 text-white p-6">
        <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

        <button onClick={() => navigate("/admin-home")} className="block mb-3">
          Dashboard
        </button>

        <button onClick={() => navigate("/usermanage")} className="block mb-3">
          Users
        </button>

        <button onClick={() => navigate("/equipmentmanage")} className="block mb-3">
          Equipment
        </button>

        <button onClick={() => navigate("/penalties")} className="block mb-3">
          Penalty
        </button>

        <button onClick={() => navigate("/adminprofile")} className="block mb-3">
          Profile
        </button>
      </div>

      {/* 🔥 DASHBOARD ONLY */}
      <div className="flex-1 p-8 bg-gray-100">
        <h1 className="text-2xl font-bold mb-6">Admin Dashboard 📊</h1>

        <div className="grid grid-cols-3 gap-6">
          <Card title="Users" value={stats.totalUsers} />
          <Card title="Students" value={stats.students} />
          <Card title="Faculty" value={stats.faculty} />
          <Card title="Bookings" value={stats.bookings} />
          <Card title="Pending" value={stats.pending} />
        </div>
      </div>
    </div>
  );
};

const Card = ({ title, value }) => (
  <div className="bg-white p-6 rounded-xl shadow text-center">
    <p className="text-gray-500">{title}</p>
    <h2 className="text-2xl font-bold">{value || 0}</h2>
  </div>
);

export default AdminHome;