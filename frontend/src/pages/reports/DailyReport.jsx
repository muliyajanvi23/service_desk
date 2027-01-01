
import React from "react";

const DailyReport = () => {
  const repairs = JSON.parse(localStorage.getItem("repairs") || "[]");
  const payments = JSON.parse(localStorage.getItem("payments") || "[]");

  const today = new Date().toLocaleDateString();

  const todayRepairs = repairs.filter(
    (item) =>
      new Date(item.createdAt || item.date || 0).toLocaleDateString() === today
  );

  const todayPayments = payments.filter(
    (item) =>
      new Date(item.createdAt || item.date || 0).toLocaleDateString() === today
  );

  const totalAmount = todayPayments.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  return (
    <div className="page-container">
      <h2>Daily Report</h2>
      <p>Today's business report - {today}</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>{todayRepairs.length}</h3>
          <p>Today's Repairs</p>
        </div>

        <div className="dashboard-card">
          <h3>{todayPayments.length}</h3>
          <p>Today's Payments</p>
        </div>

        <div className="dashboard-card">
          <h3>₹{totalAmount}</h3>
          <p>Total Collection</p>
        </div>
      </div>

      <h3>Today's Repair Details</h3>

      <table className="common-table">
        <thead>
          <tr>
            <th>Repair ID</th>
            <th>Customer</th>
            <th>Problem</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {todayRepairs.length > 0 ? (
            todayRepairs.map((repair, index) => (
              <tr key={repair.id || index}>
                <td>{repair.id || index + 1}</td>
                <td>{repair.customerName || "N/A"}</td>
                <td>{repair.problem || "N/A"}</td>
                <td>{repair.status || "Pending"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No repairs found today.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DailyReport;
