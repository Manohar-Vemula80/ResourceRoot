import React from "react";

const FacultyProfile = () => {
  // -----------------------------
  // DUMMY FACULTY DATA
  // (Later fetched from backend)
  // -----------------------------
  const faculty = {
    name: "Dr. Anil Kumar",
    facultyId: "FAC-112",
    email: "anil.kumar@college.edu",
    department: "Electronics & Communication",
    role: "Lab Assistant",
    assignedLab: "Electronics Lab - 2",
    experience: "8 Years"
  };

  // -----------------------------
  // ACTIVITY SUMMARY
  // -----------------------------
  const stats = {
    approvalsHandled: 124,
    equipmentIssued: 96,
    issuesReported: 6
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      {/* -----------------------------
          PAGE HEADER
         ----------------------------- */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <h1 className="text-2xl font-bold">Faculty Profile</h1>
        <p className="text-slate-500">
          View your professional details and activity
        </p>
      </div>

      {/* -----------------------------
          PROFILE CARD
         ----------------------------- */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6 flex flex-col md:flex-row gap-6">

        {/* BASIC INFO */}
        <div className="flex-1">
          <h2 className="text-xl font-semibold mb-2">
            {faculty.name}
          </h2>
          <p className="text-slate-500">Faculty ID: {faculty.facultyId}</p>
          <p className="text-slate-500">Email: {faculty.email}</p>
          <p className="text-slate-500">Role: {faculty.role}</p>
        </div>

        {/* WORK INFO */}
        <div className="flex-1">
          <p className="text-slate-500">
            <strong>Department:</strong> {faculty.department}
          </p>
          <p className="text-slate-500">
            <strong>Assigned Lab:</strong> {faculty.assignedLab}
          </p>
          <p className="text-slate-500">
            <strong>Experience:</strong> {faculty.experience}
          </p>
        </div>
      </div>

      {/* -----------------------------
          ACTIVITY SUMMARY
         ----------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white rounded-xl shadow p-6 text-center">
          <p className="text-slate-500">Approvals Handled</p>
          <p className="text-2xl font-bold text-teal-600">
            {stats.approvalsHandled}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 text-center">
          <p className="text-slate-500">Equipment Issued</p>
          <p className="text-2xl font-bold text-blue-600">
            {stats.equipmentIssued}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 text-center">
          <p className="text-slate-500">Issues Reported</p>
          <p className="text-2xl font-bold text-red-500">
            {stats.issuesReported}
          </p>
        </div>

      </div>
    </div>
  );
};

export default FacultyProfile;
