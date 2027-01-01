
import React, { useEffect, useState } from "react";
import "../../styles/dashboard.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    customers: 0,
    repairs: 0,
    technicians: 0,
    receptionists: 0,
    payments: 0,
    revenue: 0
  });

  useEffect(() => {
    const customers = JSON.parse(
      localStorage.getItem("customers") || "[]"
    );

    const repairs = JSON.parse(
      localStorage.getItem("repairs") || "[]"
    );

    const technicians = JSON.parse(
      localStorage.getItem("technicians") || "[]"
    );

    const receptionists = JSON.parse(
      localStorage.getItem("receptionists") || "[]"
    );

    const payments = JSON.parse(
      localStorage.getItem("payments") || "[]"
    );

    const revenue = payments
      .filter((payment) => payment.status === "Paid")
      .reduce(
        (total, payment) =>
          total + Number(payment.amount || 0),
        0
      );

    setStats({
      customers: customers.length,
      repairs: repairs.length,
      technicians: technicians.length,
      receptionists: receptionists.length,
      payments: payments.length,
      revenue
    });
  }, []);

  const dashboardCards = [
    {
      title: "Total Customers",
      value: stats.customers,
      icon: "👥"
    },
    {
      title: "Total Repairs",
      value: stats.repairs,
      icon: "🔧"
    },
    {
      title: "Total Technicians",
      value: stats.technicians,
      icon: "👨‍🔧"
    },
    {
      title: "Total Receptionists",
      value: stats.receptionists,
      icon: "🧑‍💼"
    },
    {
      title: "Total Payments",
      value: stats.payments,
      icon: "💳"
    },
    {
      title: "Total Revenue",
      value: `₹${stats.revenue}`,
      icon: "💰"
    }
  ];

  return (
    <div className="dashboard-container">

      <div className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <p>Welcome to Mobile Repair ServiceDesk</p>
      </div>

      <div className="dashboard-cards">

        {dashboardCards.map((card, index) => (
          <div className="dashboard-card" key={index}>

            <div className="card-icon">
              {card.icon}
            </div>

            <div className="card-info">
              <h3>{card.value}</h3>
              <p>{card.title}</p>
            </div>

          </div>
        ))}

      </div>

      <div className="dashboard-section">
        <h3>System Overview</h3>

        <p>
          Manage customers, technicians, repairs,
          payments and other service activities
          from your admin dashboard.
        </p>
      </div>

    </div>
  );
};

export default AdminDashboard;
