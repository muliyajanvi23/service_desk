
import React from "react";

const MonthlyReport = () => {
  const repairs = JSON.parse(localStorage.getItem("repairs") || "[]");
  const payments = JSON.parse(localStorage.getItem("payments") || "[]");

  const now = new Date();
  const month = now.getMonth();
  const year = now.getFullYear();

  const monthlyRepairs = repairs.filter((item) => {
    const date = new Date(item.createdAt || item.date || 0);
    return date.getMonth() === month && date.getFullYear() === year;
  });

  const monthlyPayments = payments.filter((item) => {
    const date = new Date(item.createdAt || item.date || 0);
    return date.getMonth() === month && date.getFullYear() === year;
  });

  const totalAmount = monthlyPayments.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  return (
    <div className="page-container">
      <h2>Monthly Report</h2>

      <p>
        Month: {now.toLocaleString("default", { month: "long" })} {year}
      </p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>{monthlyRepairs.length}</h3>
          <p>Total Repairs</p>
        </div>

        <div className="dashboard-card">
          <h3>{monthlyPayments.length}</h3>
          <p>Total Payments</p>
        </div>

        <div className="dashboard-card">
          <h3>₹{totalAmount}</h3>
          <p>Total Collection</p>
        </div>
      </div>

      <h3>Monthly Payment Details</h3>

      <table className="common-table">
        <thead>
          <tr>
            <th>Payment ID</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {monthlyPayments.length > 0 ? (
            monthlyPayments.map((payment, index) => (
              <tr key={payment.id || index}>
                <td>{payment.id || index + 1}</td>
                <td>{payment.customerName || "N/A"}</td>
                <td>₹{payment.amount || 0}</td>
                <td>{payment.status || "Paid"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No payments found this month.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MonthlyReport;
