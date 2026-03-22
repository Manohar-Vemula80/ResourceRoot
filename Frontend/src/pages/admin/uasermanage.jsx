import React, { useState, useEffect } from "react";
import axios from "axios";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [filterRole, setFilterRole] = useState("All");

  const token = localStorage.getItem("token");

  // -----------------------------
  // FETCH USERS FROM BACKEND
  // -----------------------------
  const fetchUsers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/admin/users",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setUsers(res.data);
    } catch (err) {
      console.error("User fetch error", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // -----------------------------
  // TRUST SCORE COLOR
  // -----------------------------
  const trustColor = (score) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-500";
  };

  // -----------------------------
  // UPDATE STATUS (API CALL)
  // -----------------------------
  const updateStatus = async (id, newStatus) => {
    try {
      let url = "";

      if (newStatus === "Active") {
        url = `/api/admin/users/${id}/activate`;
      } else if (newStatus === "Suspended") {
        url = `/api/admin/users/${id}/suspend`;
      } else if (newStatus === "Restricted") {
        url = `/api/admin/users/${id}/restrict`; // optional
      }

      await axios.put(`http://localhost:5000${url}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchUsers(); // refresh
    } catch (err) {
      console.error("Status update error", err);
    }
  };

  // -----------------------------
  // FILTER USERS
  // -----------------------------
  const filteredUsers =
    filterRole === "All"
      ? users
      : users.filter((u) => u.role === filterRole);

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">User Management</h1>
        <p className="text-slate-500">
          Manage users based on trust and behavior
        </p>
      </div>

      {/* FILTER */}
      <div className="bg-white rounded-xl shadow p-4 mb-6 flex gap-4">
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="px-4 py-2 border rounded-lg"
        >
          <option value="All">All Users</option>
          <option value="Student">Students</option>
          <option value="Faculty">Faculty</option>
        </select>
      </div>

      {/* USERS */}
      <div className="space-y-4">
        {filteredUsers.map((user) => (
          <div
            key={user._id}
            className="bg-white rounded-xl shadow p-6 flex flex-col md:flex-row
                       justify-between items-center gap-4"
          >
            {/* USER INFO */}
            <div>
              <p className="font-semibold">{user.username}</p>
              <p className="text-sm text-slate-500">
                {user.rollNo} | {user.role}
              </p>
            </div>

            {/* TRUST SCORE */}
            <div className="text-center">
              <p className="text-sm text-slate-500">Trust Score</p>
              <p className={`font-bold ${trustColor(user.trustScore)}`}>
                {user.trustScore}
              </p>
            </div>

            {/* STATUS */}
            <div className="text-center">
              <p className="text-sm text-slate-500">Status</p>
              <p
                className={`font-semibold ${
                  user.status === "Active"
                    ? "text-green-600"
                    : user.status === "Restricted"
                    ? "text-yellow-600"
                    : "text-red-600"
                }`}
              >
                {user.status}
              </p>
            </div>

            {/* ACTIONS */}
            <div className="flex gap-2">
              {user.status !== "Active" && (
                <button
                  onClick={() => updateStatus(user._id, "Active")}
                  className="px-3 py-1 text-sm bg-green-500 text-white rounded-lg"
                >
                  Activate
                </button>
              )}

              {user.status !== "Restricted" && (
                <button
                  onClick={() => updateStatus(user._id, "Restricted")}
                  className="px-3 py-1 text-sm bg-yellow-500 text-white rounded-lg"
                >
                  Restrict
                </button>
              )}

              {user.status !== "Suspended" && (
                <button
                  onClick={() => updateStatus(user._id, "Suspended")}
                  className="px-3 py-1 text-sm bg-red-500 text-white rounded-lg"
                >
                  Suspend
                </button>
              )}
            </div>
          </div>
        ))}

        {filteredUsers.length === 0 && (
          <p className="text-center text-slate-500">
            No users found
          </p>
        )}
      </div>
    </div>
  );
};

export default UserManagement;