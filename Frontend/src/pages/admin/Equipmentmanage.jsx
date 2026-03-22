import React, { useState, useEffect } from "react";
import axios from "axios";

const EquipmentManagement = () => {
  const [equipmentList, setEquipmentList] = useState([]);
  const [newEquipment, setNewEquipment] = useState({ name: "", category: "" });
  const [loading, setLoading] = useState(true);

  // Helper to get headers with the most recent token
  const getAuthHeader = () => {
    const token = localStorage.getItem("token");
    return {
      headers: { Authorization: `Bearer ${token}` }
    };
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  const fetchEquipment = async () => {
    try {
      setLoading(true); // Start loading state
      const { data } = await axios.get("http://localhost:5000/api/equipment", getAuthHeader());
      setEquipmentList(data);
    } catch (err) {
      console.error("Fetch error:", err.response?.data || err.message);
      // If 401 occurs, the token in localStorage is likely invalid or missing
    } finally {
      setLoading(false); // CRITICAL: Stop loading whether fetch succeeded or failed
    }
  };

  const addEquipment = async () => {
    if (!newEquipment.name || !newEquipment.category) return alert("Fill all fields");

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/equipment",
        { ...newEquipment, status: "Available" },
        getAuthHeader()
      );
      
      // Update local state with the NEW equipment object containing the MongoDB _id
      setEquipmentList([...equipmentList, data.equipment]); 
      setNewEquipment({ name: "", category: "" });
    } catch (err) {
      console.error("Add error:", err.response?.data || err.message);
      alert("Error adding equipment. Check if you are logged in.");
    }
  };

  const removeEquipment = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/equipment/${id}`, getAuthHeader());
      setEquipmentList(prev => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.error("Delete error:", err.response?.data || err.message);
      alert("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-2xl font-bold mb-6 text-slate-800">Equipment Management</h1>
        
        {/* ADD FORM */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 p-4 bg-slate-50 rounded-lg">
          <input
            className="border p-2 rounded flex-1 focus:ring-2 focus:ring-teal-400 outline-none"
            placeholder="Equipment Name"
            value={newEquipment.name}
            onChange={(e) => setNewEquipment({...newEquipment, name: e.target.value})}
          />
          <input
            className="border p-2 rounded flex-1 focus:ring-2 focus:ring-teal-400 outline-none"
            placeholder="Category"
            value={newEquipment.category}
            onChange={(e) => setNewEquipment({...newEquipment, category: e.target.value})}
          />
          <button 
            onClick={addEquipment} 
            className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded transition font-semibold"
          >
            Add to DB
          </button>
        </div>

        {/* LIST */}
        <div className="space-y-4">
          <h2 className="font-semibold text-slate-700">Inventory List</h2>
          {loading ? (
            <p className="text-teal-600 font-medium">Loading inventory from database...</p>
          ) : (
            <>
              {equipmentList.length === 0 ? (
                <p className="text-gray-400 italic">Database is empty or access is unauthorized.</p>
              ) : (
                equipmentList.map((item) => (
                  <div key={item._id} className="flex justify-between items-center border border-slate-100 p-4 rounded-lg hover:bg-slate-50 transition">
                    <div>
                      <p className="font-bold text-slate-800">{item.name}</p>
                      <div className="flex gap-2 text-sm text-gray-500">
                        <span>{item.category}</span>
                        <span>|</span>
                        <span className={item.status === 'Available' ? 'text-green-600' : 'text-orange-500'}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                    <button 
                      onClick={() => removeEquipment(item._id)} 
                      className="text-red-500 border border-red-200 px-3 py-1 rounded hover:bg-red-500 hover:text-white transition text-sm"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default EquipmentManagement;