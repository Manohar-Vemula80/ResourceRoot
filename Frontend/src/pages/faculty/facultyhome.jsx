import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const FacultyHome = () => {
  const [faculty, setFaculty] = useState(null);
  const [stats, setStats] = useState(null);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

    const navigate = useNavigate();

  useEffect(() => {
    fetchFacultyHome();
  }, []);

  const fetchFacultyHome = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await axios.get(
        "http://localhost:5000/api/faculty/home",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setFaculty(data.faculty);
      setStats(data.stats);
      setPendingRequests(data.pendingRequests);

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  // ✅ NEW: HANDLE VERIFY (APPROVE ONLY)
  const handleVerify = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/approval/${id}/approve`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert("✅ Request Approved");

      // reload data
      fetchFacultyHome();

    } catch (err) {
      console.error(err);
      alert("❌ Failed to approve");
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading dashboard...</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-600">{error}</div>;

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      {/* HEADER */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <h1 className="text-2xl font-bold">Welcome, {faculty?.name} 👋</h1>
        <p className="text-slate-500">Role: {faculty?.role}</p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <p className="text-slate-500">Pending Requests</p>
          <p className="text-2xl font-bold text-yellow-600">{stats?.pendingRequests}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <p className="text-slate-500">Equipment Issued</p>
          <p className="text-2xl font-bold text-blue-600">{stats?.equipmentIssued}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <p className="text-slate-500">Returns Due Today</p>
          <p className="text-2xl font-bold text-red-500">{stats?.returnsToday}</p>
        </div>
      </div>

      {/* PENDING REQUESTS */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Pending Booking Requests</h2>
          <Link to="/approvals" className="text-sm text-teal-600 font-medium">
            View All →
          </Link>
        </div>

        <div className="space-y-4">
          {pendingRequests.map((req) => (
            <div key={req.id} className="border rounded-lg p-4 flex justify-between items-center">
              
              <div>
                <p className="font-semibold">{req.student} — {req.equipment}</p>
                <p className="text-sm text-slate-500">📅 {req.date} | ⏰ {req.time}</p>
              </div>

              <div className="flex gap-2">

                {/* ✅ FIXED VERIFY BUTTON */}
                <button
                  onClick={() => navigate(`/condition-check/${req.id}`)}
                  className="text-sm bg-green-500 text-white px-3 py-1 rounded-lg"
                >
                  Verify
                </button>

                {/* REVIEW */}
                <Link
                  to="/approvals"
                  className="text-sm bg-teal-500 text-white px-3 py-1 rounded-lg"
                >
                  Review
                </Link>

              </div>
            </div>
          ))}
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          to="/approvals"
          className="bg-teal-500 text-white rounded-xl p-6 text-center font-semibold"
        >
          ✅ Approval Dashboard
        </Link>

        <div className="bg-white rounded-xl shadow p-6 text-center font-semibold text-slate-400">
          Select a request above to verify
        </div>
      </div>
    </div>
  );
};

export default FacultyHome;