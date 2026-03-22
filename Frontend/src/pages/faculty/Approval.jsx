import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ApprovalPage = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("pending");
  const [pending, setPending] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPending();
    fetchHistory();

    const interval = setInterval(() => {
      fetchPending();
      fetchHistory();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const fetchPending = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/approval", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setPending(res.data);
    } catch (err) {
      console.error("Pending fetch error", err);
    }
  };

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/approval/history",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setHistory(res.data);
    } catch (err) {
      console.error("History fetch error", err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/approval/${id}/approve`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("✅ Request Approved");

      fetchPending();
      fetchHistory();
    } catch (err) {
      console.error("Approve error", err);
    }
  };

  const handleReject = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/approval/${id}/reject`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      fetchPending();
      fetchHistory();
    } catch (err) {
      console.error("Reject error", err);
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Approved":
        return "bg-emerald-100 text-emerald-600";
      case "Rejected":
        return "bg-rose-100 text-rose-600";
      case "Returned":
        return "bg-blue-100 text-blue-600";
      case "In-Use":
        return "bg-yellow-100 text-yellow-700";
      case "Damaged Returned":
        return "bg-red-100 text-red-600";
      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  if (loading) return <p className="p-10">Loading...</p>;

  return (
    <div className="p-10 bg-[#f8fafc] min-h-screen">

      {/* TABS */}
      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setActiveTab("pending")}
          className={`px-6 py-2 rounded-full font-bold ${activeTab === "pending" ? "bg-teal-500 text-white" : "bg-gray-200"
            }`}
        >
          Pending
        </button>

        <button
          onClick={() => setActiveTab("history")}
          className={`px-6 py-2 rounded-full font-bold ${activeTab === "history" ? "bg-teal-500 text-white" : "bg-gray-200"
            }`}
        >
          History
        </button>
      </div>

      {/* PENDING */}
      {activeTab === "pending" && (
        <div className="space-y-4">
          {pending.length === 0 ? (
            <p>No pending requests</p>
          ) : (
            pending.map((req) => (
              <div key={req.id} className="bg-white p-4 rounded-xl shadow flex justify-between">
                <div>
                  <h3 className="font-bold">
                    {req.student} — {req.equipment}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {req.date} | {req.time}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/condition-check/${req.id}`)}
                    className="bg-green-500 text-white px-4 py-1 rounded"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => handleReject(req.id)}
                    className="bg-red-500 text-white px-4 py-1 rounded"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* HISTORY */}
      {activeTab === "history" && (
        <div className="space-y-4">
          {history.length === 0 ? (
            <p>No history found</p>
          ) : (
            history.map((req) => (
              <div key={req.id} className="bg-white p-4 rounded-xl shadow flex justify-between">
                <div>
                  <h3 className="font-bold">
                    {req.student} — {req.equipment}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {req.date} | {req.time}
                  </p>
                </div>

                <div className="text-right">
                  <span className={`px-4 py-1 rounded-full text-xs font-bold ${getStatusStyle(req.status)}`}>
                    {req.status}
                  </span>

                  {/* ✅ ISSUE BUTTON */}
                  {req.status === "Approved" && (
                    <button
                      onClick={() => navigate(`/condition-check/${req.id}`)}
                      className="block mt-2 text-xs bg-green-500 text-white px-3 py-1 rounded"
                    >
                      Issue Equipment
                    </button>
                  )}

                  {/* ✅ RETURN BUTTON */}
                  {req.status === "In-Use" && (
                    <button
                      onClick={() => navigate(`/condition-check/${req.id}`)}
                      className="block mt-2 text-xs bg-blue-500 text-white px-3 py-1 rounded"
                    >
                      Mark Returned
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default ApprovalPage;