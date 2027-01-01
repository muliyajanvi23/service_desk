import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AddPayment = () => {
  const navigate = useNavigate();

  const [repairs, setRepairs] = useState([]);
  const [formData, setFormData] = useState({
    customerName: "",
    repairId: "",
    amount: "",
    paymentMethod: "Cash",
    status: "Paid",
    transactionId: "",
    date: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    const savedRepairs = JSON.parse(
      localStorage.getItem("repairs") || "[]"
    );
    setRepairs(savedRepairs);
  }, []);

  const handleRepairChange = (e) => {
    const repair = repairs.find(
      (item) => String(item.id) === e.target.value
    );

    setFormData({
      ...formData,
      repairId: e.target.value,
      customerName: repair?.customerName || "",
      amount: repair?.repairCost || "",
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.repairId || !formData.amount) {
      alert("Please select repair and enter amount.");
      return;
    }

    const payments = JSON.parse(
      localStorage.getItem("payments") || "[]"
    );

    const newPayment = {
      id: Date.now().toString(),
      ...formData,
      amount: Number(formData.amount),
      date: formData.date,
    };

    localStorage.setItem(
      "payments",
      JSON.stringify([...payments, newPayment])
    );

    alert("Payment added successfully!");
    navigate("/receptionist/payments");
  };

  return (
    <div className="page-container">
      <h2>Add Payment</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Select Repair</label>
          <select
            name="repairId"
            value={formData.repairId}
            onChange={handleRepairChange}
            required
          >
            <option value="">Select Repair</option>
            {repairs.map((repair) => (
              <option key={repair.id} value={repair.id}>
                {repair.customerName} - {repair.mobileBrand}{" "}
                {repair.mobileModel}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Customer Name</label>
          <input
            type="text"
            value={formData.customerName}
            readOnly
          />
        </div>

        <div className="form-group">
          <label>Amount</label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            min="1"
            required
          />
        </div>

        <div className="form-group">
          <label>Payment Method</label>
          <select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
          >
            <option value="Cash">Cash</option>
            <option value="UPI">UPI</option>
            <option value="Card">Card</option>
            <option value="Bank Transfer">Bank Transfer</option>
          </select>
        </div>

        <div className="form-group">
          <label>Payment Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
          </select>
        </div>

        <div className="form-group">
          <label>Transaction ID</label>
          <input
            type="text"
            name="transactionId"
            value={formData.transactionId}
            onChange={handleChange}
            placeholder="Enter transaction ID"
          />
        </div>

        <div className="form-group">
          <label>Payment Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Save Payment</button>
        <button
          type="button"
          onClick={() => navigate("/receptionist/payments")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default AddPayment;