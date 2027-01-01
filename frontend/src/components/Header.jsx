import React from "react";
import { FaBars, FaMobileAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

function Header({ onMenuClick }) {
  const { user } = useAuth();
  const initials = (user?.name || "Admin")
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="admin-topbar">
      <div className="admin-topbar__brand">
        <button className="admin-topbar__menu" type="button" aria-label="Open navigation" onClick={onMenuClick}>
          <FaBars />
        </button>
        <span className="admin-topbar__mobile-mark"><FaMobileAlt /></span>
        <span className="admin-topbar__brand-copy"><strong>Mobile Repair</strong><small>Service desk</small></span>
      </div>
      <div className="admin-topbar__right">
        <span className="admin-topbar__status"><i /> System online</span>
        <span className="admin-topbar__divider" />
        <div className="admin-topbar__user">
          <span className="admin-topbar__avatar">{initials}</span>
          <span><strong>{user?.name || "Administrator"}</strong><small>{user?.role || "admin"}</small></span>
        </div>
      </div>
    </header>
  );
}

export default Header;
