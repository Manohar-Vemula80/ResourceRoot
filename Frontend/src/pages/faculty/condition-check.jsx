import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";


const ConditionVerification = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [remarks, setRemarks] = useState("");
  const [error, setError] = useState(""); // Track error messages

  const [conditions, setConditions] = useState({
    physicalDamage: false,
    functionalIssue: false,
    accessoriesMissing: false
  });

  // ConditionVerification.jsx
  useEffect(() => {
    const fetchBookingDetails = async () => {
      if (!bookingId || bookingId === "undefined") {
        setError("Waiting for valid Booking ID...");
        setLoading(false);
        return;
      }

      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `http://localhost:5000/api/bookings/${bookingId}`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        setBooking(res.data);
        setError("");
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.response?.data?.message || "Server error");
      } finally {
        setLoading(false);
      }
    };

    fetchBookingDetails();
  }, [bookingId]);

  const handleCheckboxChange = (e) => {
    setConditions({ ...conditions, [e.target.name]: e.target.checked });
  };

  const fetchBooking = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:5000/api/bookings/${bookingId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setBooking(res.data);

    } catch (err) {
      console.error("Booking fetch error", err);
    }
  };

  useEffect(() => {
    fetchBooking();
  }, []);

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");
      const isDamaged = Object.values(conditions).some(val => val === true);

      // If Status is Approved -> It's a Pre-use issue. 
      // If Status is In-Use -> It's a Post-use return.
      const isPreUse = booking.status === "Pending";

      const endpoint = isPreUse
        ? "http://localhost:5000/api/condition/pre-use"
        : "http://localhost:5000/api/condition/post-use";

      const payload = {
        bookingId,
        remarks: `${remarks} | Checklist: ${JSON.stringify(conditions)}`,
        damage: isDamaged
      };

      const res = await axios.post(endpoint, payload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert(res.data.message);
      navigate("/faculty-home");
    } catch (err) {
      alert(err.response?.data?.message || "Error submitting report");
    }
  };

  if (loading) return <div className="p-10 text-center animate-pulse">Checking database...</div>;

  if (error) return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-sm">
        <div className="text-red-500 text-5xl mb-4">⚠️</div>
        <h2 className="text-xl font-bold text-slate-800 mb-2">System Error</h2>
        <p className="text-slate-500 mb-6">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="bg-teal-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-teal-600 transition"
        >
          Retry Connection
        </button>
      </div>
    </div>
  );

  const isPreUse = booking.status === "Pending";
  const isReturn = booking.status === "In-Use";

  return (
    <div className="min-h-screen bg-slate-100 p-6 flex justify-center">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-xl">
        <h1 className="text-2xl font-bold mb-1">
          {isPreUse
            ? "Equipment Issue Verification"
            : "Equipment Return Inspection"}
        </h1>
        <p className={`mb-6 font-medium ${isPreUse ? "text-blue-500" : "text-orange-500"}`}>
          {isPreUse
            ? "🔍 Inspect equipment before issuing to student"
            : "📦 Inspect equipment after return from student"}
        </p>

        <div className="border border-slate-200 rounded-xl p-4 mb-6 bg-slate-50/50">
          <div className="grid grid-cols-2 gap-y-2 text-sm">
            <span className="text-slate-500">Student Name:</span>
            <span className="font-semibold text-right">
              {booking.student?.username || "Anonymous Student"}
            </span>
            <span className="text-slate-500">Equipment:</span>
            <span className="font-semibold text-right">{booking.equipment?.name}</span>
            <span className="text-slate-500">Current Status:</span>
            <span className="text-right">
              <span className="px-2 py-0.5 bg-teal-100 text-teal-700 rounded text-[10px] uppercase font-black">
                {booking.status}
              </span>
            </span>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="font-semibold text-slate-700 mb-3">Physical Checklist</h2>
          <div className="space-y-2">
            {Object.keys(conditions).map((key) => (
              <label key={key} className="flex items-center gap-3 p-3 border border-transparent hover:border-slate-200 hover:bg-white rounded-xl cursor-pointer transition-all">
                <input
                  type="checkbox"
                  name={key}
                  checked={conditions[key]}
                  onChange={handleCheckboxChange}
                  className="w-5 h-5 accent-teal-600 rounded"
                />
                <span className="text-slate-600 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <label className="font-semibold text-slate-700 mb-2 block">Additional Remarks</label>
          <textarea
            rows="3"
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-400 focus:border-transparent outline-none transition"
            placeholder="Type any specific issues found here..."
          />
        </div>

        <button
          onClick={handleSubmit}
          className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all transform active:scale-[0.98] ${isPreUse ? "bg-teal-500 hover:bg-teal-600" : "bg-orange-500 hover:bg-orange-600"
            }`}
        >
          {isPreUse
            ? "✅ Approve & Issue Equipment"
            : "📦 Confirm Return & Check Damage"}
        </button>
      </div>
    </div>
  );
};

export default ConditionVerification;