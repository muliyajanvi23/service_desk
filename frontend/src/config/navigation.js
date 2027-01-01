import {
  FaBoxOpen,
  FaChartBar,
  FaCog,
  FaFileAlt,
  FaFileInvoice,
  FaHome,
  FaMobileAlt,
  FaMoneyBillWave,
  FaTags,
  FaTools,
  FaUserFriends,
  FaUsers
} from "react-icons/fa";

export const navigationByRole = {
  admin: [
    { section: "Workspace", items: [
      { name: "Overview", path: "/admin", icon: FaHome, end: true },
      { name: "Users", path: "/admin/users", icon: FaUsers },
      { name: "Customers", path: "/admin/customers", icon: FaUserFriends },
      { name: "Receptionists", path: "/admin/receptionists", icon: FaUsers },
      { name: "Technicians", path: "/admin/technicians", icon: FaTools }
    ] },
    { section: "Service operations", items: [
      { name: "Repairs", path: "/admin/repairs", icon: FaCog },
      { name: "Services", path: "/admin/services", icon: FaBoxOpen },
      { name: "Categories", path: "/admin/categories", icon: FaTags },
      { name: "Spare parts", path: "/admin/spareparts", icon: FaBoxOpen }
    ] },
    { section: "Business", items: [
      { name: "Payments", path: "/admin/payments", icon: FaMoneyBillWave },
      { name: "Invoices", path: "/admin/invoices", icon: FaFileInvoice },
      { name: "Feedback", path: "/admin/feedback", icon: FaFileAlt }
    ] },
    { section: "Insights", items: [
      { name: "Daily report", path: "/admin/reports/daily", icon: FaChartBar },
      { name: "Monthly report", path: "/admin/reports/monthly", icon: FaChartBar },
      { name: "Yearly report", path: "/admin/reports/yearly", icon: FaChartBar }
    ] }
  ],
  receptionist: [
    { section: "Workspace", items: [
      { name: "Dashboard", path: "/receptionist", icon: FaHome, end: true },
      { name: "Customers", path: "/receptionist/customers", icon: FaUserFriends },
      { name: "Mobiles", path: "/receptionist/mobiles", icon: FaMobileAlt },
      { name: "Repairs", path: "/receptionist/repairs", icon: FaTools },
      { name: "Payments", path: "/receptionist/payments", icon: FaMoneyBillWave },
      { name: "Invoices", path: "/receptionist/invoices", icon: FaFileInvoice }
    ] }
  ],
  technician: [
    { section: "Workspace", items: [
      { name: "Dashboard", path: "/technician", icon: FaHome, end: true },
      { name: "My repairs", path: "/technician/repairs", icon: FaTools },
      { name: "Spare parts", path: "/technician/spareparts", icon: FaBoxOpen }
    ] }
  ],
  customer: [
    { section: "Workspace", items: [
      { name: "Dashboard", path: "/customer", icon: FaHome, end: true },
      { name: "My mobiles", path: "/customer/mobiles", icon: FaMobileAlt },
      { name: "Repair requests", path: "/customer/repairs", icon: FaTools },
      { name: "Services", path: "/customer/services", icon: FaBoxOpen },
      { name: "Payments", path: "/customer/payments", icon: FaMoneyBillWave },
      { name: "Invoices", path: "/customer/invoices", icon: FaFileInvoice }
    ] }
  ]
};
