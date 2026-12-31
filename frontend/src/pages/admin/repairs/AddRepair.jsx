
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSave, FaArrowLeft } from "react-icons/fa";

function AddRepair() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    customerName: "",
    mobileBrand: "",
    mobileModel: "",
    imei: "",
    problem: "",
    technicianName: "",
    repairDate: "",
    status: "Pending",
    estimatedCost: "",
    description: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const repairs = JSON.parse(localStorage.getItem("repairs") || "[]");

    repairs.push({
      id: Date.now(),
      ...form,
      estimatedCost: Number(form.estimatedCost)
    });

    localStorage.setItem("repairs", JSON.stringify(repairs));

    alert("Repair added successfully!");
    navigate("/admin/repairs");
  };

  return (
    <div className="container">
      <h2 className="page-title">Add New Repair</h2>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Customer Name *</label>
            <input name="customerName" value={form.customerName} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Mobile Brand *</label>
            <input name="mobileBrand" value={form.mobileBrand} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Mobile Model *</label>
            <input name="mobileModel" value={form.mobileModel} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>IMEI Number</label>
            <input name="imei" value={form.imei} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Problem *</label>
            <textarea name="problem" value={form.problem} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Technician Name</label>
            <input name="technicianName" value={form.technicianName} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Repair Date</label>
            <input type="date" name="repairDate" value={form.repairDate} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Status</label>
            <select name="status" value={form.status} onChange={handleChange}>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Waiting for Parts</option>
              <option>Completed</option>
              <option>Delivered</option>
              <option>Cancelled</option>
            </select>
          </div>

          <div className="form-group">
            <label>Estimated Cost (₹)</label>
            <input type="number" min="0" name="estimatedCost" value={form.estimatedCost} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} />
          </div>

          <button className="primary-btn" type="submit"><FaSave /> Save Repair</button>
          <button type="button" className="cancel-btn" style={{ marginLeft: "10px" }} onClick={() => navigate("/admin/repairs")}><FaArrowLeft /> Back</button>
        </form>
      </div>
    </div>
  );
}

export default AddRepair;
