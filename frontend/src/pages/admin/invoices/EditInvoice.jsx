
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditInvoice() {
  const { id } = useParams();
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

  useEffect(() => {
    const invoices = JSON.parse(localStorage.getItem("invoices")) || [];

    const invoice = invoices.find(
      (item) => String(item.id) === String(id)
    );

    if (invoice) {
      setFormData({
        invoiceNumber: invoice.invoiceNumber || "",
        customerName: invoice.customerName || "",
        repairId: invoice.repairId || "",
        amount: invoice.amount ?? "",
        tax: invoice.tax ?? "",
        invoiceDate: invoice.invoiceDate || "",
        description: invoice.description || ""
      });
    }
  }, [id]);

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

    const updatedInvoices = invoices.map((item) =>
      String(item.id) === String(id)
        ? {
            ...item,
            ...formData,
            amount: Number(formData.amount),
            tax: Number(formData.tax),
            totalAmount
          }
        : item
    );

    localStorage.setItem("invoices", JSON.stringify(updatedInvoices));

    alert("Invoice updated successfully!");
    navigate("/admin/invoices");
  };

  return (
    <div className="form-container">
      <h2>Edit Invoice</h2>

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
        <input type="number" value={totalAmount} readOnly />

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

        <button type="submit">Update Invoice</button>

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

export default EditInvoice;
