
import React from "react";
import { FaBars } from "react-icons/fa";

function Navbar({ toggleSidebar }) {
  return (
    <nav className="top-navbar">

      <button
        className="menu-toggle"
        onClick={toggleSidebar}
      >
        <FaBars />
      </button>

      <h3>Dashboard Management</h3>

      <div className="navbar-profile">
        Welcome to ServiceDesk
      </div>

    </nav>
  );
}

export default Navbar;
