
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const UpdateRepair = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [repair, setRepair] = useState({
    status: "Pending",
    notes: "",
    repairCost: ""
  });

  useEffect(() => {
    const repairs = JSON.parse(localStorage.getItem("repairs")) || [];

    const selected = repairs.find(
      (item) => String(item.id) === String(id)
    );

    if (selected) {
      setRepair({
        status: selected.status || "Pending",
        notes: selected.notes || "",
        repairCost: selected.repairCost ?? ""
      });
    }
  }, [id]);

  const handleChange = (e) => {
    setRepair({
      ...repair,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const repairs = JSON.parse(localStorage.getItem("repairs")) || [];

    const updated = repairs.map((item) =>
      String(item.id) === String(id)
        ? {
            ...item,
            status: repair.status,
            notes: repair.notes,
            repairCost: Number(repair.repairCost) || 0,
            updatedAt: new Date().toISOString()
          }
        : item
    );

    localStorage.setItem("repairs", JSON.stringify(updated));

    alert("Repair updated successfully!");
    navigate("/receptionist/repairs");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Update Repair Status</h2>

        <Link to="/receptionist/repairs" className="btn btn-secondary">
          Back
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="form-card">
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
            <option value="Waiting for Parts">Waiting for Parts</option>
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

        <div className="form-group">
          <label>Repair Notes</label>

          <textarea
            name="notes"
            value={repair.notes}
            onChange={handleChange}
            rows="4"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Update Repair
          </button>

          <Link to="/receptionist/repairs" className="btn btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default UpdateRepair;
