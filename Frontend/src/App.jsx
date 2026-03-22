import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

/* Auth */
import Register from "./Auth/register";
import Login from "./Auth/login";
import ForgotPassword from "./Auth/Forget";

/* Student */
import Home from "./pages/student/Home";
import Dashboard from "./pages/student/Dashboard";
import EquipmentCatalog from "./pages/student/EquipmentCatalog";
import MyBookings from "./pages/student/MyBookings";
import RequestBooking from "./pages/student/RequestBooking";
import ProfileTrustScore from "./pages/student/Profile";

/* Faculty */
import FacultyHome from "./pages/faculty/facultyhome";
import ApprovalDashboard from "./pages/faculty/Approval";
import ConditionVerification from "./pages/faculty/condition-check";
import FacultyProfile from "./pages/faculty/Facultyprofile";

/* Admin */
import AdminHome from "./pages/admin/adminhome";
import EquipmentManagement from "./pages/admin/Equipmentmanage";
import UserManagement from "./pages/admin/uasermanage";
import PenaltyUsageLogs from "./pages/admin/panalty_history";
import AdminProfile from "./pages/admin/adminprofile";

import "./index.css";

/* ---------------- PROTECTED ROUTES ---------------- */

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
};

const RoleRoute = ({ children, role }) => {
  const userRole = localStorage.getItem("role"); // admin / faculty / student
  return userRole === role ? children : <Navigate to="/login" />;
};

/* ---------------- APP ---------------- */

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* -------- AUTH -------- */}
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot" element={<ForgotPassword />} />

        {/* -------- STUDENT -------- */}
        <Route
          path="/student-home"
          element={
            <ProtectedRoute>
              <RoleRoute role="student">
                <Home />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <RoleRoute role="student">
                <Dashboard />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/equipment"
          element={
            <ProtectedRoute>
              <RoleRoute role="student">
                <EquipmentCatalog />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <RoleRoute role="student">
                <MyBookings />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/request-booking/:equipmentId?"
          element={
            <ProtectedRoute>
              <RoleRoute role="student">
                <RequestBooking />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <RoleRoute role="student">
                <ProfileTrustScore />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        {/* -------- FACULTY -------- */}
        <Route
          path="/faculty-home"
          element={
            <ProtectedRoute>
              <RoleRoute role="faculty">
                <FacultyHome />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/approvals"
          element={
            <ProtectedRoute>
              <RoleRoute role="faculty">
                <ApprovalDashboard />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/condition-check/:bookingId"
          element={
            <ProtectedRoute>
              <RoleRoute role="faculty">
                <ConditionVerification />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/faculty-profile"
          element={
            <ProtectedRoute>
              <RoleRoute role="faculty">
                <FacultyProfile />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        {/* -------- ADMIN -------- */}
        <Route
          path="/admin-home"
          element={
            <ProtectedRoute>
              <RoleRoute role="admin">
                <AdminHome />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/equipmentmanage"
          element={
            <ProtectedRoute>
              <RoleRoute role="admin">
                <EquipmentManagement />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/usermanage"
          element={
            <ProtectedRoute>
              <RoleRoute role="admin">
                <UserManagement />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/penalties"
          element={
            <ProtectedRoute>
              <RoleRoute role="admin">
                <PenaltyUsageLogs />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/adminprofile"
          element={
            <ProtectedRoute>
              <RoleRoute role="admin">
                <AdminProfile />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
