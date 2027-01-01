import React from "react";
import { FaBars } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const labels = {
  admin: "Overview", users: "Users", customers: "Customers", receptionists: "Receptionists",
  technicians: "Technicians", repairs: "Repairs", services: "Services", categories: "Categories",
  spareparts: "Spare parts", payments: "Payments", invoices: "Invoices", feedback: "Feedback",
  reports: "Reports", daily: "Daily report", monthly: "Monthly report", yearly: "Yearly report", profile: "Profile settings"
};

function Navbar({ toggleSidebar }) {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const parts = pathname.split("/").filter(Boolean).slice(1);
  const section = parts[0] || "admin";
  const action = parts[1];
  const current = section === "reports" && parts[1] ? parts[1] : section;
  const baseTitle = labels[current] || current.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
  const title = ["add", "create", "edit", "view", "assign", "update"].includes(action)
    ? `${action[0].toUpperCase()}${action.slice(1)} ${baseTitle.toLowerCase()}`
    : baseTitle;

  return (
    <div className="admin-pagebar">
      <div className="admin-pagebar__crumbs"><span>{user?.role || "Admin"} workspace</span><b>/</b><strong>{title}</strong></div>
      {toggleSidebar && <button className="legacy-menu-toggle" type="button" onClick={toggleSidebar} aria-label="Toggle navigation"><FaBars /></button>}
      <span className="admin-pagebar__hint">Manage your service operations</span>
    </div>
  );
}

export default Navbar;
