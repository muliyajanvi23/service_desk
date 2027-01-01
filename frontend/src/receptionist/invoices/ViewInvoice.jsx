import React from "react";
import { Link, useParams } from "react-router-dom";

const ViewInvoice = () => {
  const { id } = useParams();

  const invoices = JSON.parse(
    localStorage.getItem("invoices") || "[]"
  );

  const invoice = invoices.find(
    (item) => String(item.id) === String(id)
  );

  if (!invoice) {
    return (
      <div className="page-container">
        <h2>Invoice Not Found</h2>
        <Link to="/receptionist/invoices">
          Back to Invoice List
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h2>Invoice Details</h2>

      <div className="invoice-details">
        <h3>Mobile Repair ServiceDesk</h3>
        <p>Repair Service Invoice</p>
        <hr />

        <p>
          <strong>Invoice Number:</strong>{" "}
          {invoice.invoiceNumber}
        </p>

        <p>
          <strong>Invoice Date:</strong> {invoice.date}
        </p>

        <p>
          <strong>Customer Name:</strong>{" "}
          {invoice.customerName}
        </p>

        <p>
          <strong>Repair ID:</strong> {invoice.repairId}
        </p>

        <p>
          <strong>Mobile:</strong> {invoice.mobile}
        </p>

        <p>
          <strong>Repair Problem:</strong> {invoice.problem}
        </p>

        <hr />

        <p>
          <strong>Service Charge:</strong> ₹
          {invoice.serviceCharge}
        </p>

        <p>
          <strong>Spare Parts Charge:</strong> ₹
          {invoice.partsCharge || 0}
        </p>

        <p>
          <strong>Discount:</strong> ₹
          {invoice.discount || 0}
        </p>

        <h3>Total Amount: ₹{invoice.amount}</h3>
      </div>

      <button onClick={() => window.print()}>
        Print Invoice
      </button>

      <Link to="/receptionist/invoices">
        <button>Back</button>
      </Link>
    </div>
  );
};

export default ViewInvoice;