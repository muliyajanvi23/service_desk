
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const UpdateRepair = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [repair, setRepair] = useState({
    customerName: "",
    mobileBrand: "",
    mobileModel: "",
    imei: "",
    problem: "",
    technicianId: "",
    status: "Pending",
    repairCost: "",
    notes: ""
  });

  const [technicians, setTechnicians] = useState([]);

  useEffect(() => {
    const savedRepairs =
      JSON.parse(localStorage.getItem("repairs")) || [];

    const savedTechnicians =
      JSON.parse(localStorage.getItem("technicians")) || [];

    const selectedRepair = savedRepairs.find(
      (item) => String(item.id) === String(id)
    );

    if (selectedRepair) {
      setRepair({
        customerName: selectedRepair.customerName || "",
        mobileBrand: selectedRepair.mobileBrand || "",
        mobileModel: selectedRepair.mobileModel || "",
        imei: selectedRepair.imei || "",
        problem: selectedRepair.problem || "",
        technicianId: selectedRepair.technicianId || "",
        status: selectedRepair.status || "Pending",
        repairCost: selectedRepair.repairCost || "",
        notes: selectedRepair.notes || ""
      });
    }

    setTechnicians(savedTechnicians);
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setRepair({
      ...repair,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const savedRepairs =
      JSON.parse(localStorage.getItem("repairs")) || [];

    const updatedRepairs = savedRepairs.map((item) =>
      String(item.id) === String(id)
        ? {
            ...item,
            ...repair,
            repairCost: Number(repair.repairCost) || 0,
            updatedAt: new Date().toISOString()
          }
        : item
    );

    localStorage.setItem(
      "repairs",
      JSON.stringify(updatedRepairs)
    );

    alert("Repair details updated successfully!");

    navigate("/admin/repairs");
  };

  const handleCancel = () => {
    navigate("/admin/repairs");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2>Update Repair</h2>
          <p>Update mobile repair information</p>
        </div>

        <Link to="/admin/repairs" className="btn btn-secondary">
          Back to Repairs
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="form-card">
        <div className="form-grid">

          <div className="form-group">
            <label>Customer Name</label>
            <input
              type="text"
              name="customerName"
              value={repair.customerName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Mobile Brand</label>
            <input
              type="text"
              name="mobileBrand"
              value={repair.mobileBrand}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Mobile Model</label>
            <input
              type="text"
              name="mobileModel"
              value={repair.mobileModel}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>IMEI Number</label>
            <input
              type="text"
              name="imei"
              value={repair.imei}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label>Repair Problem</label>
            <textarea
              name="problem"
              value={repair.problem}
              onChange={handleChange}
              rows="3"
              required
            />
          </div>

          <div className="form-group">
            <label>Assign Technician</label>
            <select
              name="technicianId"
              value={repair.technicianId}
              onChange={handleChange}
            >
              <option value="">Select Technician</option>

              {technicians.map((technician) => (
                <option
                  key={technician.id}
                  value={technician.id}
                >
                  {technician.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Repair Status</label>
            <select
              name="status"
              value={repair.status}
              onChange={handleChange}
              required
            >
              <option value="Pending">Pending</option>
              <option value="Assigned">Assigned</option>
              <option value="In Progress">In Progress</option>
              <option value="Waiting for Parts">
                Waiting for Parts
              </option>
              <option value="Completed">Completed</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="form-group">
            <label>Repair Cost (₹)</label>
            <input
              type="number"
              name="repairCost"
              value={repair.repairCost}
              onChange={handleChange}
              min="0"
            />
          </div>

          <div className="form-group full-width">
            <label>Repair Notes</label>
            <textarea
              name="notes"
              value={repair.notes}
              onChange={handleChange}
              rows="4"
              placeholder="Enter repair notes..."
            />
          </div>

        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Update Repair
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleCancel}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateRepair;
