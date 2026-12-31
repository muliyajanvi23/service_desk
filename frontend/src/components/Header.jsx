
import React from "react";
import { FaMobileAlt, FaBell, FaUserCircle } from "react-icons/fa";

function Header() {
  return (
    <header className="main-header">

      <div className="header-logo">
        <FaMobileAlt size={28} />
        <h2>Mobile Repair ServiceDesk</h2>
      </div>

      <div className="header-right">

        <FaBell size={20} />

        <div className="header-user">
          <FaUserCircle size={25} />
          <span>Admin</span>
        </div>

      </div>

    </header>
  );
}

export default Header;
