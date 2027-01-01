
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateInvoice = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    customerName: "",
    repairId: "",
    amount: "",
    tax: "",
    paymentStatus: "Pending",
    description: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const invoices = JSON.parse(
      localStorage.getItem("invoices") || "[]"
    );

    const newInvoice = {
      id: Date.now(),
      ...formData,
      total:
        Number(formData.amount) +
        Number(formData.tax),
      invoiceDate: new Date().toLocaleDateString()
    };

    localStorage.setItem(
      "invoices",
      JSON.stringify([...invoices, newInvoice])
    );

    alert("Invoice Created Successfully!");

    navigate("/admin/invoices");
  };

  return (
    <div className="page-container">
      <h2>Create Invoice</h2>

      <form onSubmit={handleSubmit} className="form-container">

        <div className="form-group">
          <label>Customer Name</label>
          <input
            type="text"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Repair ID</label>
          <input
            type="text"
            name="repairId"
            value={formData.repairId}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Amount</label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            min="0"
            required
          />
        </div>

        <div className="form-group">
          <label>Tax</label>
          <input
            type="number"
            name="tax"
            value={formData.tax}
            onChange={handleChange}
            min="0"
            required
          />
        </div>

        <div className="form-group">
          <label>Payment Status</label>
          <select
            name="paymentStatus"
            value={formData.paymentStatus}
            onChange={handleChange}
          >
            <option value="Pending">Pending</option>
            <option value="Paid">Paid</option>
          </select>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <h3>
          Total: ₹
          {Number(formData.amount || 0) +
            Number(formData.tax || 0)}
        </h3>

        <button type="submit">
          Create Invoice
        </button>

        <button
          type="button"
          onClick={() => navigate("/admin/invoices")}
        >
          Cancel
        </button>

      </form>
    </div>
  );
};

export default CreateInvoice;
