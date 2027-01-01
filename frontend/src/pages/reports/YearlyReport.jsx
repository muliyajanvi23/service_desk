
import React from "react";

const YearlyReport = () => {
  const repairs = JSON.parse(localStorage.getItem("repairs") || "[]");
  const payments = JSON.parse(localStorage.getItem("payments") || "[]");

  const currentYear = new Date().getFullYear();

  const yearlyRepairs = repairs.filter((item) => {
    const date = new Date(item.createdAt || item.date || 0);
    return date.getFullYear() === currentYear;
  });

  const yearlyPayments = payments.filter((item) => {
    const date = new Date(item.createdAt || item.date || 0);
    return date.getFullYear() === currentYear;
  });

  const totalAmount = yearlyPayments.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  return (
    <div className="page-container">
      <h2>Yearly Report</h2>
      <p>Financial Year Report: {currentYear}</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>{yearlyRepairs.length}</h3>
          <p>Total Repairs</p>
        </div>

        <div className="dashboard-card">
          <h3>{yearlyPayments.length}</h3>
          <p>Total Payments</p>
        </div>

        <div className="dashboard-card">
          <h3>₹{totalAmount}</h3>
          <p>Yearly Collection</p>
        </div>
      </div>

      <h3>Yearly Payment Details</h3>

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
          {yearlyPayments.length > 0 ? (
            yearlyPayments.map((payment, index) => (
              <tr key={payment.id || index}>
                <td>{payment.id || index + 1}</td>
                <td>{payment.customerName || "N/A"}</td>
                <td>₹{payment.amount || 0}</td>
                <td>{payment.status || "Paid"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No payments found this year.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default YearlyReport;
