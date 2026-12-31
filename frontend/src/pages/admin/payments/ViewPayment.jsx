
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaEdit } from "react-icons/fa";

function ViewPayment() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [payment, setPayment] = useState(null);

  useEffect(() => {
    const payments = JSON.parse(localStorage.getItem("payments") || "[]");

    const selected = payments.find(
      (item) => String(item.id) === String(id)
    );

    setPayment(selected || null);
  }, [id]);

  if (!payment) {
    return (
      <div className="container">
        <h2 className="page-title">Payment Not Found</h2>

        <button className="primary-btn" onClick={() => navigate("/admin/payments")}>
          <FaArrowLeft /> Back
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="page-title">Payment Details</h2>

      <div className="card">
        <p><strong>Customer Name:</strong> {payment.customerName}</p>
        <p><strong>Repair ID:</strong> {payment.repairId}</p>
        <p><strong>Amount:</strong> ₹{payment.amount}</p>
        <p><strong>Payment Method:</strong> {payment.paymentMethod}</p>
        <p><strong>Transaction ID:</strong> {payment.transactionId || "-"}</p>
        <p><strong>Status:</strong> {payment.status}</p>
        <p><strong>Payment Date:</strong> {payment.paymentDate || "-"}</p>
        <p><strong>Description:</strong> {payment.description || "-"}</p>

        <div style={{ marginTop: "20px" }}>
          <button
            className="primary-btn"
            onClick={() => navigate(`/admin/payments/edit/${payment.id}`)}
          >
            <FaEdit /> Edit Payment
          </button>

          <button
            className="cancel-btn"
            style={{ marginLeft: "10px" }}
            onClick={() => navigate("/admin/payments")}
          >
            <FaArrowLeft /> Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default ViewPayment;
