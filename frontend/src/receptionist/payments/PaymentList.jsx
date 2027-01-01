
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const PaymentList = () => {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    setPayments(JSON.parse(localStorage.getItem("payments")) || []);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Delete this payment?")) {
      const updated = payments.filter(
        (payment) => String(payment.id) !== String(id)
      );

      localStorage.setItem("payments", JSON.stringify(updated));
      setPayments(updated);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2>Payment Management</h2>
          <p>View and manage customer payments</p>
        </div>

        <Link to="/receptionist/payments/add" className="btn btn-primary">
          Add Payment
        </Link>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>No.</th>
              <th>Customer</th>
              <th>Repair ID</th>
              <th>Payment Method</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {payments.length > 0 ? (
              payments.map((payment, index) => (
                <tr key={payment.id || index}>
                  <td>{index + 1}</td>
                  <td>{payment.customerName || "N/A"}</td>
                  <td>{payment.repairId || "N/A"}</td>
                  <td>{payment.paymentMethod || "N/A"}</td>
                  <td>₹{payment.amount || 0}</td>
                  <td>{payment.status || "Pending"}</td>
                  <td>
                    {payment.date
                      ? new Date(payment.date).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(payment.id)}
                      className="btn btn-sm btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center">
                  No payments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentList;
