
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaSave, FaArrowLeft } from "react-icons/fa";

function EditRepair() {
  const navigate = useNavigate();
  const { id } = useParams();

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

  useEffect(() => {
    const repairs = JSON.parse(localStorage.getItem("repairs") || "[]");
    const repair = repairs.find((item) => String(item.id) === String(id));

    if (repair) {
      setForm({
        customerName: repair.customerName || "",
        mobileBrand: repair.mobileBrand || "",
        mobileModel: repair.mobileModel || "",
        imei: repair.imei || "",
        problem: repair.problem || "",
        technicianName: repair.technicianName || "",
        repairDate: repair.repairDate || "",
        status: repair.status || "Pending",
        estimatedCost: repair.estimatedCost ?? "",
        description: repair.description || ""
      });
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const repairs = JSON.parse(localStorage.getItem("repairs") || "[]");

    const updated = repairs.map((item) =>
      String(item.id) === String(id)
        ? { ...item, ...form, estimatedCost: Number(form.estimatedCost) }
        : item
    );

    localStorage.setItem("repairs", JSON.stringify(updated));

    alert("Repair updated successfully!");
    navigate("/admin/repairs");
  };

  return (
    <div className="container">
      <h2 className="page-title">Edit Repair</h2>

      <div className="card">
        <form onSubmit={handleSubmit}>
          {[
            ["customerName", "Customer Name"],
            ["mobileBrand", "Mobile Brand"],
            ["mobileModel", "Mobile Model"],
            ["imei", "IMEI Number"],
            ["technicianName", "Technician Name"],
            ["repairDate", "Repair Date"],
            ["estimatedCost", "Estimated Cost"]
          ].map(([name, label]) => (
            <div className="form-group" key={name}>
              <label>{label}</label>
              <input
                type={name === "repairDate" ? "date" : name === "estimatedCost" ? "number" : "text"}
                name={name}
                value={form[name]}
                onChange={handleChange}
              />
            </div>
          ))}

          <div className="form-group">
            <label>Problem</label>
            <textarea name="problem" value={form.problem} onChange={handleChange} required />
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
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} />
          </div>

          <button type="submit" className="primary-btn"><FaSave /> Update Repair</button>
          <button type="button" className="cancel-btn" style={{ marginLeft: "10px" }} onClick={() => navigate("/admin/repairs")}><FaArrowLeft /> Back</button>
        </form>
      </div>
    </div>
  );
}

export default EditRepair;
