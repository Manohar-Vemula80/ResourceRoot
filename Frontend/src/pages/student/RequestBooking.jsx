import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const RequestBooking = () => {
  const { equipmentId } = useParams();
  const navigate = useNavigate();

  const [equipmentList, setEquipmentList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingData, setBookingData] = useState({
    equipmentId: "",
    date: "",
    timeSlot: "",
    expectedReturnDate: "",
    purpose: ""
  });

  // 1. Fetch equipment with AUTH HEADERS to fix the 401 error
  useEffect(() => {
    const fetchEquipment = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get("http://localhost:5000/api/equipment", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setEquipmentList(data);
      } catch (err) {
        console.error("Failed to load equipment list", err);
        if (err.response?.status === 401) {
          alert("Session expired. Please login again.");
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchEquipment();
  }, [navigate]);

  // 2. Sync URL parameter with state
  useEffect(() => {
    if (equipmentId) {
      setBookingData((prev) => ({ ...prev, equipmentId }));
    }
  }, [equipmentId]);

  const handleChange = (e) => {
    setBookingData({ ...bookingData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      
      // Verification: Prevent sending '1' or '2'
      if (bookingData.equipmentId.length < 10) {
          alert("Invalid Equipment selection. Please select from the list.");
          return;
      }

      const response = await axios.post(
        "http://localhost:5000/api/bookings",
        bookingData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.status === 201 || response.status === 200) {
        alert("Booking submitted successfully!");
        navigate("/my-bookings");
      }
    } catch (error) {
      console.error("Booking error:", error.response?.data);
      alert(error.response?.data?.message || "Server Error");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 flex justify-center">
      <div className="bg-white rounded-2xl shadow p-6 w-full max-w-lg">
        <h1 className="text-2xl font-bold mb-1">Request Booking</h1>
        <p className="text-slate-500 mb-6 text-sm">Fill in the details to request this equipment.</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Select Equipment</label>
            <select
              name="equipmentId"
              value={bookingData.equipmentId}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-400 outline-none bg-white"
            >
              <option value="">-- Choose Equipment --</option>
              {equipmentList.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name} ({item.category})
                </option>
              ))}
            </select>
            {loading && <p className="text-xs text-teal-600 mt-1">Loading inventory...</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Booking Date</label>
            <input type="date" name="date" required value={bookingData.date} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-400 outline-none" />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Time Slot</label>
            <select name="timeSlot" required value={bookingData.timeSlot} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-400 outline-none bg-white">
              <option value="">Select Time Slot</option>
              <option value="09:00 - 12:00">09:00 - 12:00</option>
              <option value="12:00 - 15:00">12:00 - 15:00</option>
              <option value="15:00 - 18:00">15:00 - 18:00</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Expected Return Date</label>
            <input type="date" name="expectedReturnDate" required value={bookingData.expectedReturnDate} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-400 outline-none" />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Purpose of Use</label>
            <textarea name="purpose" required placeholder="Describe why you need this equipment..." value={bookingData.purpose} onChange={handleChange} rows="3" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-400 outline-none" />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-teal-500 text-white py-3 rounded-lg font-semibold hover:bg-teal-600 transition disabled:bg-slate-300"
          >
            {loading ? "Loading..." : "Submit Request"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RequestBooking;