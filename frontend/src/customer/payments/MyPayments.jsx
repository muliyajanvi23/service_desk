import React, { useEffect, useState } from "react";

const MyPayments = () => {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const allPayments = JSON.parse(
      localStorage.getItem("payments") || "[]"
    );

    const customerPayments = allPayments.filter(
      (payment) =>
        String(payment.customerId) === String(user.id) ||
        String(payment.customerId) === String(user._id)
    );

    setPayments(customerPayments);
  }, []);

  const totalPaid = payments
    .filter((payment) => payment.status === "Paid")
    .reduce(
      (total, payment) => total + Number(payment.amount || 0),
      0
    );

  return (
    <div className="page-container">
      <h2>My Payments</h2>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Payments</h3>
          <h2>{payments.length}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Total Paid Amount</h3>
          <h2>₹{totalPaid}</h2>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Payment ID</th>
            <th>Repair ID</th>
            <th>Amount</th>
            <th>Payment Method</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {payments.length === 0 ? (
            <tr>
              <td colSpan="7">No payment records found.</td>
            </tr>
          ) : (
            payments.map((payment, index) => (
              <tr key={payment.id || payment._id || index}>
                <td>{index + 1}</td>
                <td>{payment.id || payment._id}</td>
                <td>{payment.repairId || "N/A"}</td>
                <td>₹{payment.amount || 0}</td>
                <td>{payment.paymentMethod || "N/A"}</td>
                <td>{payment.status || "Pending"}</td>
                <td>{payment.date || "N/A"}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MyPayments;