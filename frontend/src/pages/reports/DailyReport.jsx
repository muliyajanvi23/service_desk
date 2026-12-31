
import React, { useEffect, useState } from "react";

function DailyReport() {
  const [repairs, setRepairs] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    setRepairs(JSON.parse(localStorage.getItem("repairs")) || []);
    setPayments(JSON.parse(localStorage.getItem("payments")) || []);
  }, []);

  const today = new Date().toISOString().split("T")[0];

  const todayRepairs = repairs.filter(
    (item) => item.repairDate === today
  );

  const todayPayments = payments.filter(
    (item) => item.paymentDate === today
  );

  const completed = todayRepairs.filter(
    (item) => item.status === "Completed" ||
              item.status === "Delivered"
  ).length;

  const revenue = todayPayments
    .filter((item) => item.status === "Paid")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  return (
    <div className="page-container">
      <h2>Daily Report</h2>

      <p><strong>Date:</strong> {today}</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Today's Repairs</h3>
          <h2>{todayRepairs.length}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Completed Repairs</h3>
          <h2>{completed}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Today's Revenue</h3>
          <h2>₹{revenue}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Payments</h3>
          <h2>{todayPayments.length}</h2>
        </div>
      </div>

      <h3>Today's Repair Details</h3>

      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Mobile</th>
              <th>Problem</th>
              <th>Technician</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {todayRepairs.length > 0 ? (
              todayRepairs.map((item) => (
                <tr key={item.id}>
                  <td>{item.customerName}</td>
                  <td>{item.mobileBrand} {item.mobileModel}</td>
                  <td>{item.problem}</td>
                  <td>{item.technicianName || "Not Assigned"}</td>
                  <td>{item.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No repairs today.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DailyReport;
