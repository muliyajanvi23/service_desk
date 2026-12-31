import React, { useEffect, useState } from "react";
import api from "../../services/api";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCustomers: 0,
    totalTechnicians: 0,
    totalRepairs: 0,
    completedRepairs: 0,
    pendingRepairs: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const response = await api.get("/reports/dashboard");

      const data = response.data.data || response.data;

      setStats({
        totalUsers: data.totalUsers || 0,
        totalCustomers: data.totalCustomers || 0,
        totalTechnicians: data.totalTechnicians || 0,
        totalRepairs: data.totalRepairs || 0,
        completedRepairs: data.completedRepairs || 0,
        pendingRepairs: data.pendingRepairs || 0
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Dashboard data could not be loaded."
      );
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers
    },
    {
      title: "Total Customers",
      value: stats.totalCustomers
    },
    {
      title: "Total Technicians",
      value: stats.totalTechnicians
    },
    {
      title: "Total Repairs",
      value: stats.totalRepairs
    },
    {
      title: "Completed Repairs",
      value: stats.completedRepairs
    },
    {
      title: "Pending Repairs",
      value: stats.pendingRepairs
    }
  ];

  if (loading) {
    return <h3>Loading Dashboard...</h3>;
  }

  return (
    <div className="dashboard-page">
      <h2>Admin Dashboard</h2>
      <p>Welcome to Mobile Repair ServiceDesk Admin Panel.</p>

      {error && <p className="error-text">{error}</p>}

      <div className="dashboard-cards">
        {cards.map((card) => (
          <div className="dashboard-card" key={card.title}>
            <h3>{card.title}</h3>
            <h2>{card.value}</h2>
          </div>
        ))}
      </div>

      <button onClick={fetchDashboard}>
        Refresh Dashboard
      </button>
    </div>
  );
};

export default AdminDashboard;