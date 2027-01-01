import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const InvoiceList = () => {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    loadInvoices();
  }, []);

  const loadInvoices = () => {
    const data = JSON.parse(
      localStorage.getItem("invoices") || "[]"
    );
    setInvoices(data);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this invoice?")) {
      const updated = invoices.filter(
        (invoice) => invoice.id !== id
      );

      localStorage.setItem("invoices", JSON.stringify(updated));
      setInvoices(updated);
    }
  };

  return (
    <div className="page-container">
      <h2>Invoice Management</h2>

      <Link to="/receptionist/invoices/create">
        <button>Create Invoice</button>
      </Link>

      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Invoice Number</th>
            <th>Customer</th>
            <th>Repair ID</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {invoices.length === 0 ? (
            <tr>
              <td colSpan="7">No invoices found.</td>
            </tr>
          ) : (
            invoices.map((invoice, index) => (
              <tr key={invoice.id}>
                <td>{index + 1}</td>
                <td>{invoice.invoiceNumber}</td>
                <td>{invoice.customerName}</td>
                <td>{invoice.repairId}</td>
                <td>₹{invoice.amount}</td>
                <td>{invoice.date}</td>
                <td>
                  <Link
                    to={`/receptionist/invoices/view/${invoice.id}`}
                  >
                    View
                  </Link>{" "}
                  <button
                    onClick={() => handleDelete(invoice.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default InvoiceList;