import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaChevronRight, FaMobileAlt, FaSignOutAlt, FaUserCircle } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { navigationByRole } from "../config/navigation";

function Sidebar({ role = "admin", isOpen = true, onNavigate }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const groups = navigationByRole[role] || [];

  const signOut = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className={`sidebar ${isOpen ? "sidebar--open" : "sidebar--closed"}`} aria-label="Primary navigation">
      <NavLink className="sidebar-brand" to={`/${role}`} onClick={onNavigate}>
        <span className="sidebar-brand__mark"><FaMobileAlt /></span>
        <span><strong>Mobile Repair</strong><small>Service desk</small></span>
      </NavLink>

      <div className="sidebar__scroll">
        {groups.map((group) => (
          <section className="sidebar-group" key={group.section}>
            <p className="sidebar-group__label">{group.section}</p>
            {group.items.map(({ name, path, icon: Icon, end }) => (
              <NavLink
                key={path}
                to={path}
                end={Boolean(end)}
                onClick={onNavigate}
                className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
              >
                <Icon /><span>{name}</span><FaChevronRight className="sidebar-link__arrow" />
              </NavLink>
            ))}
          </section>
        ))}
      </div>

      <div className="sidebar__account">
        <div className="sidebar__identity">
          <span className="sidebar__avatar">{(user?.name || role).slice(0, 1).toUpperCase()}</span>
          <span><strong>{user?.name || `${role} account`}</strong><small>{role}</small></span>
        </div>
        <NavLink className="sidebar-link" to={`/${role}/profile`} onClick={onNavigate}>
          <FaUserCircle /><span>Profile settings</span><FaChevronRight className="sidebar-link__arrow" />
        </NavLink>
        <button className="sidebar-link sidebar-link--logout" type="button" onClick={signOut}>
          <FaSignOutAlt /><span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
