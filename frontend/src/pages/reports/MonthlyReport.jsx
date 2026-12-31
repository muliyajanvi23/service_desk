
import React, { useEffect, useState } from "react";

function MonthlyReport() {
  const [repairs, setRepairs] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    setRepairs(JSON.parse(localStorage.getItem("repairs")) || []);
    setPayments(JSON.parse(localStorage.getItem("payments")) || []);
  }, []);

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyRepairs = repairs.filter((item) => {
    if (!item.repairDate) return false;

    const date = new Date(item.repairDate + "T00:00:00");

    return (
      date.getMonth() === currentMonth &&
      date.getFullYear() === currentYear
    );
  });

  const monthlyPayments = payments.filter((item) => {
    if (!item.paymentDate) return false;

    const date = new Date(item.paymentDate + "T00:00:00");

    return (
      date.getMonth() === currentMonth &&
      date.getFullYear() === currentYear
    );
  });

  const completed = monthlyRepairs.filter(
    (item) => item.status === "Completed" ||
              item.status === "Delivered"
  ).length;

  const revenue = monthlyPayments
    .filter((item) => item.status === "Paid")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  return (
    <div className="page-container">
      <h2>Monthly Report</h2>

      <p>
        <strong>Month:</strong>{" "}
        {new Date(currentYear, currentMonth).toLocaleString(
          "en-IN",
          { month: "long", year: "numeric" }
        )}
      </p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Repairs</h3>
          <h2>{monthlyRepairs.length}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Completed Repairs</h3>
          <h2>{completed}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Monthly Revenue</h3>
          <h2>₹{revenue}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Total Payments</h3>
          <h2>{monthlyPayments.length}</h2>
        </div>
      </div>

      <h3>Monthly Repair Details</h3>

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
            {monthlyRepairs.length > 0 ? (
              monthlyRepairs.map((item) => (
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
                <td colSpan="6">No monthly records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MonthlyReport;
