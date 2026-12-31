
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPlus,
  FaSearch,
  FaEye,
  FaEdit,
  FaTrash
} from "react-icons/fa";

function PaymentList() {
  const navigate = useNavigate();
  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("payments") || "[]");
    setPayments(data);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Delete this payment?")) {
      const updated = payments.filter(
        (item) => String(item.id) !== String(id)
      );

      setPayments(updated);
      localStorage.setItem("payments", JSON.stringify(updated));
    }
  };

  const filtered = payments.filter((item) =>
    [
      item.customerName,
      item.paymentMethod,
      item.transactionId,
      item.status
    ].some((value) =>
      String(value || "").toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className="container">
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
        <h2 className="page-title">Payment Management</h2>

        <button className="primary-btn" onClick={() => navigate("/admin/payments/add")}>
          <FaPlus /> Add Payment
        </button>
      </div>

      <div className="card" style={{ marginBottom: "20px" }}>
        <label>Search Payment</label>

        <div style={{ position: "relative", marginTop: "8px" }}>
          <FaSearch style={{ position: "absolute", left: "12px", top: "13px" }} />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer, transaction or method..."
            style={{
              width: "100%",
              padding: "11px 11px 11px 38px",
              border: "1px solid #ddd",
              borderRadius: "6px"
            }}
          />
        </div>
      </div>

      <div className="card">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>No.</th>
                <th>Customer</th>
                <th>Repair ID</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Transaction ID</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filtered.length > 0 ? (
                filtered.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.customerName || "-"}</td>
                    <td>{item.repairId || "-"}</td>
                    <td>₹{item.amount}</td>
                    <td>{item.paymentMethod}</td>
                    <td>{item.transactionId || "-"}</td>
                    <td>{item.status || "Pending"}</td>
                    <td>{item.paymentDate || "-"}</td>

                    <td>
                      <button
                        className="view-btn"
                        onClick={() => navigate(`/admin/payments/view/${item.id}`)}
                      >
                        <FaEye />
                      </button>

                      <button
                        className="edit-btn"
                        onClick={() => navigate(`/admin/payments/edit/${item.id}`)}
                      >
                        <FaEdit />
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(item.id)}
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" style={{ textAlign: "center", padding: "20px" }}>
                    No Payments Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default PaymentList;
