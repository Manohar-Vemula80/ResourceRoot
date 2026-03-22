import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminProfile = () => {
  const [admin, setAdmin] = useState(null);
  const [stats, setStats] = useState({});

  const token = localStorage.getItem("token");

  // 👤 FETCH PROFILE
  const fetchProfile = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/auth/profile",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setAdmin(res.data);
    } catch (err) {
      console.error("Profile error", err);
    }
  };

  // 📊 FETCH STATS
  const fetchStats = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/admin/admin-stats",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setStats(res.data);
    } catch (err) {
      console.error("Stats error", err);
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchStats();
  }, []);

  if (!admin) return <p className="p-6">Loading...</p>;

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      {/* HEADER */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <h1 className="text-2xl font-bold">Admin Profile</h1>
        <p className="text-slate-500">
          System administrator details and activity overview
        </p>
      </div>

      {/* PROFILE */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6 flex flex-col md:flex-row gap-6">

        {/* BASIC INFO */}
        <div className="flex-1">
          <h2 className="text-xl font-semibold mb-2">
            {admin.username}
          </h2>
          <p className="text-slate-500">Email: {admin.email}</p>
          <p className="text-slate-500">Role: {admin.role}</p>
        </div>

        {/* SYSTEM INFO */}
        <div className="flex-1">
          <p className="text-slate-500">
            <strong>Department:</strong> {admin.department || "N/A"}
          </p>
          <p className="text-slate-500">
            <strong>Access Level:</strong> {admin.accessLevel || "Full"}
          </p>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white rounded-xl shadow p-6 text-center">
          <p className="text-slate-500">Equipment Managed</p>
          <p className="text-2xl font-bold text-teal-600">
            {stats.equipmentManaged || 0}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 text-center">
          <p className="text-slate-500">Users Managed</p>
          <p className="text-2xl font-bold text-blue-600">
            {stats.usersManaged || 0}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 text-center">
          <p className="text-slate-500">Penalties Resolved</p>
          <p className="text-2xl font-bold text-red-500">
            {stats.penaltiesResolved || 0}
          </p>
        </div>

      </div>
    </div>
  );
};

export default AdminProfile;