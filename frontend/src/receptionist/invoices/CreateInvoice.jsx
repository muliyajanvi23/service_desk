import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateInvoice = () => {
  const navigate = useNavigate();

  const [repairs, setRepairs] = useState([]);

  const [formData, setFormData] = useState({
    repairId: "",
    customerName: "",
    mobile: "",
    problem: "",
    serviceCharge: "",
    partsCharge: "",
    discount: "0",
    amount: "",
    date: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("repairs") || "[]"
    );
    setRepairs(data);
  }, []);

  const handleRepairChange = (e) => {
    const repair = repairs.find(
      (item) => String(item.id) === e.target.value
    );

    if (repair) {
      setFormData({
        ...formData,
        repairId: e.target.value,
        customerName: repair.customerName || "",
        mobile: `${repair.mobileBrand || ""} ${
          repair.mobileModel || ""
        }`.trim(),
        problem: repair.problem || "",
        serviceCharge: repair.repairCost || "",
      });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const calculateTotal = () => {
    const service = Number(formData.serviceCharge) || 0;
    const parts = Number(formData.partsCharge) || 0;
    const discount = Number(formData.discount) || 0;

    return Math.max(0, service + parts - discount);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.repairId) {
      alert("Please select a repair.");
      return;
    }

    const invoices = JSON.parse(
      localStorage.getItem("invoices") || "[]"
    );

    const newInvoice = {
      id: Date.now().toString(),
      invoiceNumber: `INV-${Date.now()}`,
      ...formData,
      amount: calculateTotal(),
    };

    localStorage.setItem(
      "invoices",
      JSON.stringify([...invoices, newInvoice])
    );

    alert("Invoice created successfully!");
    navigate("/receptionist/invoices");
  };

  return (
    <div className="page-container">
      <h2>Create Invoice</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Select Repair</label>
          <select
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
          <label>Mobile</label>
          <input
            type="text"
            value={formData.mobile}
            readOnly
          />
        </div>

        <div className="form-group">
          <label>Repair Problem</label>
          <textarea
            value={formData.problem}
            readOnly
          />
        </div>

        <div className="form-group">
          <label>Service Charge</label>
          <input
            type="number"
            name="serviceCharge"
            value={formData.serviceCharge}
            onChange={handleChange}
            min="0"
            required
          />
        </div>

        <div className="form-group">
          <label>Spare Parts Charge</label>
          <input
            type="number"
            name="partsCharge"
            value={formData.partsCharge}
            onChange={handleChange}
            min="0"
          />
        </div>

        <div className="form-group">
          <label>Discount</label>
          <input
            type="number"
            name="discount"
            value={formData.discount}
            onChange={handleChange}
            min="0"
          />
        </div>

        <h3>Total Amount: ₹{calculateTotal()}</h3>

        <div className="form-group">
          <label>Invoice Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Create Invoice</button>
        <button
          type="button"
          onClick={() => navigate("/receptionist/invoices")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default CreateInvoice;