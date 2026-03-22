import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const StudentHome = () => {
  const [student, setStudent] = useState(null);
  const [equipmentList, setEquipmentList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudentHome = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Not authenticated");
          return;
        }

        const { data } = await axios.get(
          "http://localhost:5000/api/student/home",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setStudent(data.student);
        setEquipmentList(data.equipmentList);

      } catch (err) {
        console.error(err);
        setError(
          err.response?.data?.message || "Failed to load dashboard"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStudentHome();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      {/* WELCOME / STATUS */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">
            Hello, {student.name} 👋
          </h1>
          <p className="text-slate-500">
            Welcome to ResourceRoot+
          </p>
        </div>

        <div className="flex gap-6">
          <div className="text-center">
            <p className="text-sm text-slate-500">Trust Score</p>
            <p className="text-xl font-bold text-teal-600">
              {student.trustScore}
            </p>
          </div>

          <div className="text-center">
            <p className="text-sm text-slate-500">Active</p>
            <p className="text-xl font-bold">
              {student.activeBookings}
            </p>
          </div>

          <div className="text-center">
            <p className="text-sm text-slate-500">Pending</p>
            <p className="text-xl font-bold">
              {student.pendingRequests}
            </p>
          </div>
        </div>
      </div>

      {/* HOW BOOKING WORKS */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">
          How Booking Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
          <div className="p-4 rounded-xl bg-slate-50">📦<p>Browse</p></div>
          <div className="p-4 rounded-xl bg-slate-50">📅<p>Select Slot</p></div>
          <div className="p-4 rounded-xl bg-slate-50">✅<p>Approval</p></div>
          <div className="p-4 rounded-xl bg-slate-50">🔁<p>Return</p></div>
        </div>
      </div>

      {/* AVAILABLE EQUIPMENT */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">
            Available Equipment
          </h2>
          <Link to="/equipment" className="text-sm text-teal-600">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {equipmentList.map((item) => (
            <div key={item.id} className="border rounded-xl p-4">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-sm text-slate-500">
                {item.category}
              </p>

              <div className="mt-4 flex justify-between items-center">
                <span
                  className={`text-sm font-medium ${
                    item.status === "Available"
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {item.status}
                </span>

                {item.status === "Available" && (
                  <Link
                    to={`/request-booking/${item.id}`}
                    className="text-sm bg-teal-500 text-white px-3 py-1 rounded-lg"
                  >
                    Request
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/request-booking" className="bg-teal-500 text-white rounded-xl p-6 text-center font-semibold">
          ➕ Request Booking
        </Link>

        <Link to="/my-bookings" className="bg-white rounded-xl p-6 text-center font-semibold shadow">
          📋 My Bookings
        </Link>

        <Link to="/profile" className="bg-white rounded-xl p-6 text-center font-semibold shadow">
          👤 Profile & Trust Score
        </Link>
      </div>
    </div>
  );
};

export default StudentHome;
