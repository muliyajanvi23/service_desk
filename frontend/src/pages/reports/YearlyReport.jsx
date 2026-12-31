
import React, { useEffect, useState } from "react";

function YearlyReport() {
  const [repairs, setRepairs] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    setRepairs(JSON.parse(localStorage.getItem("repairs")) || []);
    setPayments(JSON.parse(localStorage.getItem("payments")) || []);
  }, []);

  const currentYear = new Date().getFullYear();

  const yearlyRepairs = repairs.filter((item) => {
    if (!item.repairDate) return false;

    const date = new Date(item.repairDate + "T00:00:00");

    return date.getFullYear() === currentYear;
  });

  const yearlyPayments = payments.filter((item) => {
    if (!item.paymentDate) return false;

    const date = new Date(item.paymentDate + "T00:00:00");

    return date.getFullYear() === currentYear;
  });

  const completed = yearlyRepairs.filter(
    (item) => item.status === "Completed" ||
              item.status === "Delivered"
  ).length;

  const revenue = yearlyPayments
    .filter((item) => item.status === "Paid")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  return (
    <div className="page-container">
      <h2>Yearly Report</h2>

      <p><strong>Year:</strong> {currentYear}</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Yearly Repairs</h3>
          <h2>{yearlyRepairs.length}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Completed Repairs</h3>
          <h2>{completed}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Yearly Revenue</h3>
          <h2>₹{revenue}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Total Payments</h3>
          <h2>{yearlyPayments.length}</h2>
        </div>
      </div>

      <h3>Yearly Repair Details</h3>

      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Mobile</th>
              <th>Problem</th>
              <th>Technician</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {yearlyRepairs.length > 0 ? (
              yearlyRepairs.map((item) => (
                <tr key={item.id}>
                  <td>{item.customerName}</td>
                  <td>{item.mobileBrand} {item.mobileModel}</td>
                  <td>{item.problem}</td>
                  <td>{item.technicianName || "Not Assigned"}</td>
                  <td>{item.status}</td>
                  <td>{item.repairDate}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No yearly records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default YearlyReport;
