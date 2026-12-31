
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddInvoice() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    invoiceNumber: "",
    customerName: "",
    repairId: "",
    amount: "",
    tax: "",
    invoiceDate: "",
    description: ""
  });

  const totalAmount =
    Number(formData.amount || 0) + Number(formData.tax || 0);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const invoices = JSON.parse(localStorage.getItem("invoices")) || [];

    const newInvoice = {
      id: Date.now(),
      ...formData,
      amount: Number(formData.amount),
      tax: Number(formData.tax),
      totalAmount
    };

    invoices.push(newInvoice);

    localStorage.setItem("invoices", JSON.stringify(invoices));

    alert("Invoice added successfully!");
    navigate("/admin/invoices");
  };

  return (
    <div className="form-container">
      <h2>Add Invoice</h2>

      <form onSubmit={handleSubmit}>
        <label>Invoice Number</label>
        <input
          type="text"
          name="invoiceNumber"
          value={formData.invoiceNumber}
          onChange={handleChange}
          required
        />

        <label>Customer Name</label>
        <input
          type="text"
          name="customerName"
          value={formData.customerName}
          onChange={handleChange}
          required
        />

        <label>Repair ID</label>
        <input
          type="text"
          name="repairId"
          value={formData.repairId}
          onChange={handleChange}
          required
        />

        <label>Amount (₹)</label>
        <input
          type="number"
          name="amount"
          min="0"
          value={formData.amount}
          onChange={handleChange}
          required
        />

        <label>Tax (₹)</label>
        <input
          type="number"
          name="tax"
          min="0"
          value={formData.tax}
          onChange={handleChange}
        />

        <label>Total Amount (₹)</label>
        <input
          type="number"
          value={totalAmount}
          readOnly
        />

        <label>Invoice Date</label>
        <input
          type="date"
          name="invoiceDate"
          value={formData.invoiceDate}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
        />

        <button type="submit">Save Invoice</button>

        <button
          type="button"
          onClick={() => navigate("/admin/invoices")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default AddInvoice;
