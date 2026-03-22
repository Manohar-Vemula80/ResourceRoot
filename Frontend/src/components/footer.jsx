import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto">
      
      {/* MAIN FOOTER CONTAINER */}
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* -----------------------------
            BRAND / ABOUT SECTION
           ----------------------------- */}
        <div>
          <h2 className="text-xl font-bold text-teal-400 mb-2">
            ResourceRoot<span className="text-white">+</span>
          </h2>
          <p className="text-sm text-slate-400">
            Smart campus resource management system for fair, transparent,
            and efficient equipment usage.
          </p>
        </div>

        {/* -----------------------------
            QUICK LINKS
           ----------------------------- */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-2">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/dashboard" className="hover:text-white">
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/equipment" className="hover:text-white">
                Equipment Catalog
              </Link>
            </li>
            <li>
              <Link to="/my-bookings" className="hover:text-white">
                My Bookings
              </Link>
            </li>
            <li>
              <Link to="/profile" className="hover:text-white">
                Profile & Trust Score
              </Link>
            </li>
          </ul>
        </div>

        {/* -----------------------------
            SUPPORT / INFO
           ----------------------------- */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-2">
            Support
          </h3>
          <ul className="space-y-2 text-sm">
            <li>Email: support@resourceroot.edu</li>
            <li>Help Desk: Campus Lab Office</li>
            <li>Mon–Fri: 9 AM – 5 PM</li>
          </ul>
        </div>

      </div>

      {/* -----------------------------
          BOTTOM COPYRIGHT BAR
         ----------------------------- */}
      <div className="border-t border-slate-700 py-4 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} ResourceRoot+. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
