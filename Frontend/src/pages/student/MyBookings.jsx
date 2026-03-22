import React, { useState, useEffect } from "react";
import axios from "axios";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Helper to get token (used in both fetch and delete)
  const getHeaders = () => {
    const token = localStorage.getItem("token");
    return { Authorization: `Bearer ${token}` };
  };

  useEffect(() => {
    const fetchMyBookings = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/bookings/my", {
          headers: getHeaders()
        });
        setBookings(response.data);
      } catch (err) {
        console.error("Error fetching bookings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyBookings();
  }, []);

const handleCancel = async (id) => {
  if (window.confirm("Do you want to delete this request?")) {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/bookings/cancel/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      window.location.reload(); // Refresh to show it's gone
    } catch (err) {
      alert("Error cancelling: " + err.response.data.message);
    }
  }
};

  const statusColor = (status) => {
    switch (status) {
      case "Pending": return "text-yellow-600";
      case "Approved": return "text-green-600";
      case "Rejected": return "text-red-600";
      case "Completed": return "text-slate-500";
      default: return "";
    }
  };

  if (loading) return <div className="p-6">Loading your bookings...</div>;

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">My Bookings</h1>
        <p className="text-slate-500">Track your equipment booking requests</p>
      </div>

      <div className="space-y-4">
        {bookings.map((booking) => (
          <div key={booking.id} className="bg-white rounded-xl shadow p-5 flex flex-col md:flex-row justify-between gap-4">
            <div>
              <h2 className="font-semibold text-lg">{booking.equipment}</h2>
              <p className="text-sm text-slate-500">{booking.category}</p>
              <p className="text-sm mt-2">
                📅 {booking.date} | ⏰ {booking.timeSlot}
              </p>
            </div>

            <div className="flex flex-col items-end justify-between">
              <span className={`text-sm font-semibold ${statusColor(booking.status)}`}>
                {booking.status}
              </span>

              {/* Updated Button to call handleCancel */}
              {booking.status === "Pending" && (
                <button 
                  className="mt-2 text-sm text-red-500 hover:text-red-700 font-medium hover:underline transition-colors"
                  onClick={() => handleCancel(booking.id)}
                >
                  Cancel Request
                </button>
              )}
            </div>
          </div>
        ))}

        {bookings.length === 0 && (
          <div className="text-center text-slate-500 mt-10">
            No bookings found. Try requesting some equipment!
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;