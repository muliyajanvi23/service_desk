
import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaTools,
  FaMobileAlt,
  FaWrench,
  FaCogs,
  FaBox,
  FaFileInvoice,
  FaMoneyBill,
  FaChartBar,
  FaSignOutAlt
} from "react-icons/fa";

function Sidebar({ role = "admin" }) {

  const menus = {
    admin: [
      { name: "Dashboard", path: "/admin", icon: <FaTachometerAlt /> },
      { name: "Users", path: "/admin/users", icon: <FaUsers /> },
      { name: "Customers", path: "/admin/customers", icon: <FaUsers /> },
      { name: "Technicians", path: "/admin/technicians", icon: <FaTools /> },
      { name: "Services", path: "/admin/services", icon: <FaCogs /> },
      { name: "Spare Parts", path: "/admin/spareparts", icon: <FaBox /> },
      { name: "Repairs", path: "/admin/repairs", icon: <FaWrench /> },
      { name: "Payments", path: "/admin/payments", icon: <FaMoneyBill /> },
      { name: "Invoices", path: "/admin/invoices", icon: <FaFileInvoice /> },
      { name: "Reports", path: "/admin/reports", icon: <FaChartBar /> }
    ],

    receptionist: [
      { name: "Dashboard", path: "/receptionist", icon: <FaTachometerAlt /> },
      { name: "Customers", path: "/receptionist/customers", icon: <FaUsers /> },
      { name: "Mobiles", path: "/receptionist/mobiles", icon: <FaMobileAlt /> },
      { name: "Repairs", path: "/receptionist/repairs", icon: <FaWrench /> },
      { name: "Payments", path: "/receptionist/payments", icon: <FaMoneyBill /> },
      { name: "Invoices", path: "/receptionist/invoices", icon: <FaFileInvoice /> }
    ],

    technician: [
      { name: "Dashboard", path: "/technician", icon: <FaTachometerAlt /> },
      { name: "My Repairs", path: "/technician/repairs", icon: <FaWrench /> },
      { name: "Spare Parts", path: "/technician/spareparts", icon: <FaBox /> }
    ],

    customer: [
      { name: "Dashboard", path: "/customer", icon: <FaTachometerAlt /> },
      { name: "My Mobiles", path: "/customer/mobiles", icon: <FaMobileAlt /> },
      { name: "Repair Requests", path: "/customer/repairs", icon: <FaWrench /> },
      { name: "Services", path: "/customer/services", icon: <FaCogs /> },
      { name: "Payments", path: "/customer/payments", icon: <FaMoneyBill /> },
      { name: "Invoices", path: "/customer/invoices", icon: <FaFileInvoice /> }
    ]
  };

  return (
    <aside className="sidebar">

      <div className="sidebar-title">
        <h3>{role.toUpperCase()} PANEL</h3>
      </div>

      <nav>
        {menus[role]?.map((menu, index) => (
          <NavLink
            key={index}
            to={menu.path}
            end
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            {menu.icon}
            <span>{menu.name}</span>
          </NavLink>
        ))}
      </nav>

      <NavLink to="/login" className="sidebar-link logout-link">
        <FaSignOutAlt />
        <span>Logout</span>
      </NavLink>

    </aside>
  );
}

export default Sidebar;
