import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  // -----------------------------
  // NAVIGATION LINKS FOR STUDENT
  // -----------------------------
  const navLinks = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Equipment Catalog", path: "/equipment" },
    { name: "My Bookings", path: "/my-bookings" },
    { name: "Request Booking", path: "/request-booking" },
    { name: "Profile & Trust Score", path: "/profile" }
  ];

  return (
    <nav className="w-full bg-slate-900 text-white shadow-lg">
      
      {/* NAVBAR CONTAINER */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* LOGO / BRAND */}
        <h1 className="text-2xl font-bold text-teal-400">
          ResourceRoot<span className="text-white">+</span>
        </h1>

        {/* NAV LINKS */}
        <ul className="flex gap-6">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `font-medium transition ${
                    isActive
                      ? "text-teal-400 border-b-2 border-teal-400 pb-1"
                      : "text-slate-300 hover:text-red-600"
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
