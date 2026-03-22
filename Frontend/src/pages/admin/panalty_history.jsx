import React, { useState, useEffect } from "react";
import axios from "axios";

const PenaltyUsageLogs = () => {
  const [logs, setLogs] = useState([]);
  const token = localStorage.getItem("token");

  // 🔄 FETCH FROM BACKEND
  const fetchLogs = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/admin/penalties",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setLogs(res.data);
    } catch (err) {
      console.error("Penalty fetch error", err);
    }
  };

  useEffect(() => {
    fetchLogs();

    // 🔥 AUTO REFRESH EVERY 5 SEC
    const interval = setInterval(fetchLogs, 5000);
    return () => clearInterval(interval);
  }, []);

  // ✅ MARK PAID
  const markPaid = async (id) => {
    await axios.put(
      `http://localhost:5000/api/admin/penalties/${id}/pay`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    fetchLogs();
  };

  // ❌ WAIVE
  const waivePenalty = async (id) => {
    await axios.put(
      `http://localhost:5000/api/admin/penalties/${id}/waive`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    fetchLogs();
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <div className="mb-6">
        <h1 className="text-2xl font-bold">Penalty & Usage Logs</h1>
      </div>

      <div className="space-y-4">
        {logs.map((log) => (
          <div
            key={log.id}
            className="bg-white rounded-xl shadow p-6 flex justify-between"
          >
            <div>
              <p className="font-semibold">
                {log.user} — {log.equipment}
              </p>
              <p className="text-sm text-gray-500">
                {log.rollNo} | {log.issue}
              </p>
              <p className="text-sm text-gray-500">📅 {log.date}</p>
            </div>

            <div className="text-center">
              <p>₹ {log.penalty}</p>
              <p
                className={
                  log.status === "Paid"
                    ? "text-green-600"
                    : "text-red-500"
                }
              >
                {log.status}
              </p>
            </div>

            <div className="flex gap-2">
              {log.status === "Unpaid" && (
                <button
                  onClick={() => markPaid(log.id)}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  Mark Paid
                </button>
              )}

              <button
                onClick={() => waivePenalty(log.id)}
                className="bg-gray-500 text-white px-3 py-1 rounded"
              >
                Waive
              </button>
            </div>
          </div>
        ))}

        {logs.length === 0 && (
          <p className="text-center text-gray-500">
            No penalty records
          </p>
        )}
      </div>
    </div>
  );
};

export default PenaltyUsageLogs;