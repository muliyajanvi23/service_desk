
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPlus,
  FaEye,
  FaEdit,
  FaTrash,
  FaSearch
} from "react-icons/fa";

function InvoiceList() {
  const navigate = useNavigate();

  const [invoices, setInvoices] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("invoices")) || [];
    setInvoices(saved);
  }, []);

  const deleteInvoice = (id) => {
    if (window.confirm("Are you sure you want to delete this invoice?")) {
      const updated = invoices.filter((item) => item.id !== id);
      setInvoices(updated);
      localStorage.setItem("invoices", JSON.stringify(updated));
    }
  };

  const filteredInvoices = invoices.filter((item) =>
    `${item.invoiceNumber} ${item.customerName} ${item.repairId}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="page-container">
      <h2>Invoice Management</h2>

      <div className="page-actions">
        <div>
          <FaSearch />
          <input
            type="text"
            placeholder="Search invoice..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button onClick={() => navigate("/admin/invoices/add")}>
          <FaPlus /> Add Invoice
        </button>
      </div>

      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Invoice No.</th>
              <th>Customer</th>
              <th>Repair ID</th>
              <th>Amount</th>
              <th>Tax</th>
              <th>Total</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredInvoices.length > 0 ? (
              filteredInvoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td>{invoice.invoiceNumber}</td>
                  <td>{invoice.customerName}</td>
                  <td>{invoice.repairId}</td>
                  <td>₹{invoice.amount}</td>
                  <td>₹{invoice.tax}</td>
                  <td>₹{invoice.totalAmount}</td>
                  <td>{invoice.invoiceDate}</td>
                  <td>
                    <button onClick={() =>
                      navigate(`/admin/invoices/view/${invoice.id}`)
                    }>
                      <FaEye />
                    </button>

                    <button onClick={() =>
                      navigate(`/admin/invoices/edit/${invoice.id}`)
                    }>
                      <FaEdit />
                    </button>

                    <button onClick={() => deleteInvoice(invoice.id)}>
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8">No invoices found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default InvoiceList;
