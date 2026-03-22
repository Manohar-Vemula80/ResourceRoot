import React, { useState, useEffect } from "react";
import axios from "axios";

const ProfileTrustScore = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        // We call the /profile GET route instead of /register
        const response = await axios.get("http://localhost:5000/api/auth/profile", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser(response.data);
      } catch (err) {
        console.error("Error fetching user data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <div className="p-6">Loading...</div>;

  // Integrated factors from your Model and Condition Logic
  const trustFactors = [
    { label: "Current Trust Score", value: user?.trustScore || 100, color: "text-teal-600" },
    { label: "Total Penalty Fine", value: `₹${user?.penalty || 0}`, color: "text-red-500" },
    { label: "Account Status", value: user?.status || "Active", color: user?.status === "Active" ? "text-green-600" : "text-red-500" },
  ];

  const trustLevel = (user?.trustScore || 100) >= 80 ? "Excellent" : (user?.trustScore || 100) >= 60 ? "Good" : "Restricted";

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Profile & Trust Score</h1>
        <p className="text-slate-500">Manage your profile and usage credibility</p>
      </div>

      <div className="bg-white rounded-2xl shadow p-6 mb-6 flex flex-col md:flex-row justify-between gap-6">
        {/* USER INFO FROM REGISTER/MODEL */}
        <div>
          <h2 className="text-xl font-semibold mb-2">{user?.username || "User"}</h2>
          <p className="text-slate-500">Roll No: {user?.rollNo}</p>
          <p className="text-slate-500">Email: {user?.email}</p>
          <p className="text-slate-500 font-bold">Role: {user?.role}</p>
          {user?.role === "Faculty" && (
            <p className="text-slate-500 italic">Department: {user?.department}</p>
          )}
        </div>

        {/* TRUST SCORE FROM CONDITION CHECK LOGIC */}
        <div className="flex flex-col items-center justify-center">
          <div className={`w-24 h-24 rounded-full border-8 ${(user?.trustScore || 100) < 60 ? 'border-red-500' : 'border-teal-500'} 
                         flex items-center justify-center text-2xl font-bold text-teal-600`}>
            {user?.trustScore || 100}
          </div>
          <p className="mt-2 font-medium">{trustLevel} Trust</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Trust Score Breakdown</h2>
        <ul className="space-y-3">
          {trustFactors.map((factor, index) => (
            <li key={index} className="flex justify-between border-b pb-2">
              <span className="text-slate-600">{factor.label}</span>
              <span className={`font-semibold ${factor.color}`}>{factor.value}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold mb-3">How to Improve Trust Score</h2>
        <ul className="list-disc list-inside text-slate-600 space-y-1">
          <li>Return equipment on time (Avoid penalties)</li>
          <li>Report condition honestly</li>
          <li>Avoid damage (Avoid trust reduction and fines)</li>
          <li>Cancel bookings if not needed</li>
        </ul>
      </div>
    </div>
  );
};

export default ProfileTrustScore;