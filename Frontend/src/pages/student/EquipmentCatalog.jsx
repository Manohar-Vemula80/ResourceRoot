import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const EquipmentCatalog = () => {
  const [equipmentList, setEquipmentList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFullInventory = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Session expired. Please log in again.");
          setLoading(false);
          return;
        }

        // LOGIC: Use the /api/equipment endpoint to get ALL items from the database
        // We use the same Authorization header logic from your Home page
        const { data } = await axios.get("http://localhost:5000/api/equipment", {
          headers: { Authorization: `Bearer ${token}` }
        });

        // Ensure we are handling the array correctly whether it's wrapped or direct
        const list = Array.isArray(data) ? data : (data.equipment || []); 
        setEquipmentList(list);
        setFilteredList(list);
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to connect to the equipment database.");
      } finally {
        setLoading(false);
      }
    };

    fetchFullInventory();
  }, []);

  // Filter logic for search bar
  useEffect(() => {
    const results = equipmentList.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredList(results);
  }, [searchTerm, equipmentList]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <p className="text-xl font-bold text-slate-400 animate-pulse">Accessing Inventory DB...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header and Search Area */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Equipment Catalog</h1>
          
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Search all items..."
              className="w-full px-6 py-4 rounded-[1.5rem] border-none shadow-sm bg-white focus:ring-2 focus:ring-[#14b8a6] outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="absolute right-5 top-4.5 opacity-20">🔍</span>
          </div>
        </div>

        {error ? (
          <div className="bg-white p-12 rounded-[2.5rem] shadow-sm text-center border-2 border-red-50">
            <p className="text-red-500 font-bold mb-4">{error}</p>
            <Link to="/login" className="bg-teal-500 text-white px-6 py-2 rounded-xl">Login Again</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredList.map((item) => (
              /* PREMIUM CARD STYLING */
              <div 
                key={item._id || item.id} 
                className="bg-white border border-slate-50 rounded-[2.5rem] p-10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
              >
                <div className="mb-8">
                  <h3 className="text-3xl font-black text-slate-900 mb-2 leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-slate-400 font-bold tracking-widest uppercase text-xs">
                    {item.category}
                  </p>
                </div>
                
                {/* LOGIC: Dynamic status coloring and Request button visibility */}
                <div className="mt-auto flex justify-between items-center bg-slate-50/50 p-6 rounded-[2rem]">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400 uppercase mb-1">Status</span>
                    <span className={`text-xl font-black ${
                      item.status === "Available" ? "text-emerald-500" : "text-rose-500"
                    }`}>
                      {item.status}
                    </span>
                  </div>

                  {item.status === "Available" && (
                    <Link
                      to={`/request-booking/${item._id || item.id}`}
                      className="bg-[#14b8a6] hover:bg-black text-white px-8 py-3 rounded-2xl font-black transition-all shadow-lg shadow-teal-100 uppercase text-xs tracking-wider"
                    >
                      Request
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredList.length === 0 && !loading && (
          <div className="text-center py-20 text-slate-300 font-black text-2xl italic">
            NO ITEMS MATCHING YOUR SEARCH
          </div>
        )}
      </div>
    </div>
  );
};

export default EquipmentCatalog;