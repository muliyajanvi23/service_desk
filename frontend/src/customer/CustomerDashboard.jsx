import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const CustomerDashboard = () => {
  const [mobiles, setMobiles] = useState([]);
  const [repairs, setRepairs] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const allMobiles = JSON.parse(
      localStorage.getItem("mobiles") || "[]"
    );

    const allRepairs = JSON.parse(
      localStorage.getItem("repairs") || "[]"
    );

    const allPayments = JSON.parse(
      localStorage.getItem("payments") || "[]"
    );

    const customerMobiles = allMobiles.filter(
      (item) => String(item.customerId) === String(user.id)
    );

    const customerRepairs = allRepairs.filter(
      (item) => String(item.customerId) === String(user.id)
    );

    const customerPayments = allPayments.filter(
      (item) => String(item.customerId) === String(user.id)
    );

    setMobiles(customerMobiles);
    setRepairs(customerRepairs);
    setPayments(customerPayments);
  }, []);

  const completedRepairs = repairs.filter(
    (item) => item.status === "Completed"
  ).length;

  const pendingRepairs = repairs.filter(
    (item) =>
      item.status !== "Completed" &&
      item.status !== "Delivered"
  ).length;

  return (
    <div className="page-container">
      <h2>Customer Dashboard</h2>
      <p>Welcome to Mobile Repair ServiceDesk.</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>My Mobiles</h3>
          <h2>{mobiles.length}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Total Repairs</h3>
          <h2>{repairs.length}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Pending Repairs</h3>
          <h2>{pendingRepairs}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Completed Repairs</h3>
          <h2>{completedRepairs}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Total Payments</h3>
          <h2>{payments.length}</h2>
        </div>
      </div>

      <h3>Quick Actions</h3>

      <div className="quick-actions">
        <Link to="/customer/mobiles">
          <button>My Mobiles</button>
        </Link>

        <Link to="/customer/mobiles/add">
          <button>Add Mobile</button>
        </Link>

        <Link to="/customer/repairs/new">
          <button>New Repair Request</button>
        </Link>

        <Link to="/customer/repairs">
          <button>Track Repair</button>
        </Link>

        <Link to="/customer/payments">
          <button>My Payments</button>
        </Link>
      </div>

      <h3>Recent Repairs</h3>

      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Mobile</th>
            <th>Problem</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {repairs.length === 0 ? (
            <tr>
              <td colSpan="4">No repair requests found.</td>
            </tr>
          ) : (
            repairs.slice(0, 5).map((repair, index) => (
              <tr key={repair.id}>
                <td>{index + 1}</td>
                <td>
                  {repair.mobileBrand} {repair.mobileModel}
                </td>
                <td>{repair.problem}</td>
                <td>{repair.status}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerDashboard;