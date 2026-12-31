
import React from "react";

import {
  FaUsers,
  FaMobileAlt,
  FaTools,
  FaMoneyBillWave,
  FaClock,
  FaCheckCircle
} from "react-icons/fa";

const Dashboard = () => {

  const dashboardData = [
    {
      title: "Total Customers",
      count: 250,
      icon: <FaUsers />,
      color: "#2563eb"
    },
    {
      title: "Total Repairs",
      count: 180,
      icon: <FaMobileAlt />,
      color: "#7c3aed"
    },
    {
      title: "Total Technicians",
      count: 12,
      icon: <FaTools />,
      color: "#0891b2"
    },
    {
      title: "Total Revenue",
      count: "₹85,000",
      icon: <FaMoneyBillWave />,
      color: "#16a34a"
    },
    {
      title: "Pending Repairs",
      count: 25,
      icon: <FaClock />,
      color: "#ea580c"
    },
    {
      title: "Completed Repairs",
      count: 155,
      icon: <FaCheckCircle />,
      color: "#059669"
    }
  ];

  const recentRepairs = [
    {
      id: "REP001",
      customer: "Rahul Patel",
      mobile: "Samsung Galaxy A54",
      technician: "Amit Shah",
      status: "Pending"
    },
    {
      id: "REP002",
      customer: "Priya Patel",
      mobile: "iPhone 13",
      technician: "Ravi Shah",
      status: "In Progress"
    },
    {
      id: "REP003",
      customer: "Jay Patel",
      mobile: "Redmi Note 12",
      technician: "Amit Shah",
      status: "Completed"
    },
    {
      id: "REP004",
      customer: "Neha Shah",
      mobile: "Vivo V29",
      technician: "Raj Patel",
      status: "Pending"
    }
  ];

  const getStatusClass = (status) => {

    if (status === "Completed") {
      return "status-completed";
    }

    if (status === "In Progress") {
      return "status-progress";
    }

    return "status-pending";

  };

  return (

    <div className="container">

      <h2 className="page-title">
        Admin Dashboard
      </h2>

      {/* Dashboard Cards */}

      <div className="dashboard-cards">

        {dashboardData.map((item, index) => (

          <div className="dashboard-card" key={index}>

            <div
              className="dashboard-icon"
              style={{ backgroundColor: item.color }}
            >
              {item.icon}
            </div>

            <div>
              <h3>{item.count}</h3>
              <p>{item.title}</p>
            </div>

          </div>

        ))}

      </div>

      {/* Recent Repairs */}

      <div className="card recent-repairs">

        <h3>Recent Repair Requests</h3>

        <div className="table-container">

          <table>

            <thead>
              <tr>
                <th>Repair ID</th>
                <th>Customer</th>
                <th>Mobile</th>
                <th>Technician</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {recentRepairs.map((repair) => (

                <tr key={repair.id}>

                  <td>{repair.id}</td>
                  <td>{repair.customer}</td>
                  <td>{repair.mobile}</td>
                  <td>{repair.technician}</td>

                  <td>
                    <span className={getStatusClass(repair.status)}>
                      {repair.status}
                    </span>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

};

export default Dashboard;
