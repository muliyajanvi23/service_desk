import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const TechnicianDashboard = () => {
  const [repairs, setRepairs] = useState([]);
  const [myRepairs, setMyRepairs] = useState([]);

  useEffect(() => {
    const allRepairs = JSON.parse(
      localStorage.getItem("repairs") || "[]"
    );

    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const assigned = allRepairs.filter(
      (repair) =>
        String(repair.technicianId) === String(user.id)
    );

    setRepairs(allRepairs);
    setMyRepairs(assigned);
  }, []);

  const completed = myRepairs.filter(
    (repair) => repair.status === "Completed"
  ).length;

  const pending = myRepairs.filter(
    (repair) => repair.status !== "Completed"
  ).length;

  const inProgress = myRepairs.filter(
    (repair) => repair.status === "In Progress"
  ).length;

  return (
    <div className="page-container">
      <h2>Technician Dashboard</h2>
      <p>Welcome to your Technician Dashboard.</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Assigned Repairs</h3>
          <h2>{myRepairs.length}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Pending Repairs</h3>
          <h2>{pending}</h2>
        </div>

        <div className="dashboard-card">
          <h3>In Progress</h3>
          <h2>{inProgress}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Completed Repairs</h3>
          <h2>{completed}</h2>
        </div>
      </div>

      <h3>Quick Actions</h3>

      <div className="quick-actions">
        <Link to="/technician/repairs">
          <button>My Repairs</button>
        </Link>

        <Link to="/technician/spareparts">
          <button>Spare Parts</button>
        </Link>

        <Link to="/technician/profile">
          <button>My Profile</button>
        </Link>
      </div>

      <h3>Recent Assigned Repairs</h3>

      <table>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Mobile</th>
            <th>Problem</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {myRepairs.length === 0 ? (
            <tr>
              <td colSpan="4">No repairs assigned.</td>
            </tr>
          ) : (
            myRepairs.slice(0, 5).map((repair) => (
              <tr key={repair.id}>
                <td>{repair.customerName}</td>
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

export default TechnicianDashboard;