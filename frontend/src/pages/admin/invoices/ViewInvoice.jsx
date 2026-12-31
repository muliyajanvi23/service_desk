
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ViewInvoice() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [invoice, setInvoice] = useState(null);

  useEffect(() => {
    const invoices = JSON.parse(localStorage.getItem("invoices")) || [];

    const foundInvoice = invoices.find(
      (item) => String(item.id) === String(id)
    );

    setInvoice(foundInvoice || null);
  }, [id]);

  if (!invoice) {
    return (
      <div className="page-container">
        <h2>Invoice not found</h2>
        <button onClick={() => navigate("/admin/invoices")}>
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h2>Invoice Details</h2>

      <div className="invoice-details">
        <h3>Mobile Repair ServiceDesk</h3>

        <p><strong>Invoice Number:</strong> {invoice.invoiceNumber}</p>
        <p><strong>Customer Name:</strong> {invoice.customerName}</p>
        <p><strong>Repair ID:</strong> {invoice.repairId}</p>
        <p><strong>Amount:</strong> ₹{invoice.amount}</p>
        <p><strong>Tax:</strong> ₹{invoice.tax}</p>
        <p><strong>Total Amount:</strong> ₹{invoice.totalAmount}</p>
        <p><strong>Invoice Date:</strong> {invoice.invoiceDate}</p>
        <p><strong>Description:</strong> {invoice.description || "N/A"}</p>

        <button onClick={() =>
          navigate(`/admin/invoices/edit/${invoice.id}`)
        }>
          Edit Invoice
        </button>

        <button onClick={() => navigate("/admin/invoices")}>
          Back
        </button>

        <button onClick={() => window.print()}>
          Print Invoice
        </button>
      </div>
    </div>
  );
}

export default ViewInvoice;
