import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const MyInvoices = () => {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const allInvoices = JSON.parse(
      localStorage.getItem("invoices") || "[]"
    );

    const customerInvoices = allInvoices.filter(
      (invoice) =>
        String(invoice.customerId) === String(user.id) ||
        String(invoice.customerId) === String(user._id) ||
        invoice.customerEmail === user.email
    );

    setInvoices(customerInvoices);
  }, []);

  return (
    <div className="page-container">
      <h2>My Invoices</h2>

      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Invoice Number</th>
            <th>Repair ID</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {invoices.length === 0 ? (
            <tr>
              <td colSpan="6">No invoices found.</td>
            </tr>
          ) : (
            invoices.map((invoice, index) => (
              <tr key={invoice.id || invoice._id || index}>
                <td>{index + 1}</td>
                <td>{invoice.invoiceNumber}</td>
                <td>{invoice.repairId}</td>
                <td>₹{invoice.amount || 0}</td>
                <td>{invoice.date || "N/A"}</td>
                <td>
                  <Link
                    to={`/customer/invoices/view/${invoice.id || invoice._id}`}
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MyInvoices;