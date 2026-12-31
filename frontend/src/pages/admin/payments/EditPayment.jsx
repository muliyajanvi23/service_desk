
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaSave, FaArrowLeft } from "react-icons/fa";

function EditPayment() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    customerName: "",
    repairId: "",
    amount: "",
    paymentMethod: "Cash",
    transactionId: "",
    status: "Pending",
    paymentDate: "",
    description: ""
  });

  useEffect(() => {
    const payments = JSON.parse(localStorage.getItem("payments") || "[]");

    const payment = payments.find(
      (item) => String(item.id) === String(id)
    );

    if (payment) {
      setForm({
        customerName: payment.customerName || "",
        repairId: payment.repairId || "",
        amount: payment.amount ?? "",
        paymentMethod: payment.paymentMethod || "Cash",
        transactionId: payment.transactionId || "",
        status: payment.status || "Pending",
        paymentDate: payment.paymentDate || "",
        description: payment.description || ""
      });
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payments = JSON.parse(localStorage.getItem("payments") || "[]");

    const updated = payments.map((item) =>
      String(item.id) === String(id)
        ? { ...item, ...form, amount: Number(form.amount) }
        : item
    );

    localStorage.setItem("payments", JSON.stringify(updated));

    alert("Payment updated successfully!");
    navigate("/admin/payments");
  };

  return (
    <div className="container">
      <h2 className="page-title">Edit Payment</h2>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Customer Name *</label>
            <input name="customerName" value={form.customerName} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Repair ID *</label>
            <input name="repairId" value={form.repairId} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Amount (₹) *</label>
            <input type="number" min="1" name="amount" value={form.amount} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Payment Method</label>
            <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange}>
              <option>Cash</option>
              <option>UPI</option>
              <option>Credit Card</option>
              <option>Debit Card</option>
              <option>Net Banking</option>
            </select>
          </div>

          <div className="form-group">
            <label>Transaction ID</label>
            <input name="transactionId" value={form.transactionId} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Status</label>
            <select name="status" value={form.status} onChange={handleChange}>
              <option>Paid</option>
              <option>Pending</option>
              <option>Failed</option>
              <option>Refunded</option>
            </select>
          </div>

          <div className="form-group">
            <label>Payment Date</label>
            <input type="date" name="paymentDate" value={form.paymentDate} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} />
          </div>

          <button type="submit" className="primary-btn">
            <FaSave /> Update Payment
          </button>

          <button
            type="button"
            className="cancel-btn"
            style={{ marginLeft: "10px" }}
            onClick={() => navigate("/admin/payments")}
          >
            <FaArrowLeft /> Back
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditPayment;
