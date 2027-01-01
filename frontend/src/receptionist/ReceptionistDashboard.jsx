
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ReceptionistDashboard = () => {
  const [customers, setCustomers] = useState([]);
  const [repairs, setRepairs] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    setCustomers(JSON.parse(localStorage.getItem("customers")) || []);
    setRepairs(JSON.parse(localStorage.getItem("repairs")) || []);
    setPayments(JSON.parse(localStorage.getItem("payments")) || []);
  }, []);

  const pendingRepairs = repairs.filter(
    (repair) => repair.status !== "Completed" &&
      repair.status !== "Delivered"
  ).length;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2>Receptionist Dashboard</h2>
          <p>Welcome to Mobile Repair ServiceDesk</p>
        </div>
      </div>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Customers</h3>
          <h2>{customers.length}</h2>
          <Link to="/receptionist/customers">View Customers</Link>
        </div>

        <div className="dashboard-card">
          <h3>Total Repairs</h3>
          <h2>{repairs.length}</h2>
          <Link to="/receptionist/repairs">View Repairs</Link>
        </div>

        <div className="dashboard-card">
          <h3>Pending Repairs</h3>
          <h2>{pendingRepairs}</h2>
          <Link to="/receptionist/repairs">Check Repairs</Link>
        </div>

        <div className="dashboard-card">
          <h3>Total Payments</h3>
          <h2>{payments.length}</h2>
          <Link to="/receptionist/payments">View Payments</Link>
        </div>
      </div>

      <div className="dashboard-actions">
        <h3>Quick Actions</h3>

        <Link to="/receptionist/customers/add" className="btn btn-primary">
          Add Customer
        </Link>

        <Link to="/receptionist/repairs/add" className="btn btn-primary">
          Create Repair
        </Link>

        <Link to="/receptionist/payments/add" className="btn btn-primary">
          Add Payment
        </Link>
      </div>
    </div>
  );
};

export default ReceptionistDashboard;
