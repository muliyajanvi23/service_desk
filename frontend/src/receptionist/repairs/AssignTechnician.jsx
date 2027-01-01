
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const AssignTechnician = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [technicians, setTechnicians] = useState([]);
  const [technicianId, setTechnicianId] = useState("");

  useEffect(() => {
    const allTechnicians =
      JSON.parse(localStorage.getItem("technicians")) || [];

    const repairs = JSON.parse(localStorage.getItem("repairs")) || [];

    const selectedRepair = repairs.find(
      (item) => String(item.id) === String(id)
    );

    setTechnicians(allTechnicians);
    setTechnicianId(selectedRepair?.technicianId || "");
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const technician = technicians.find(
      (item) => String(item.id) === String(technicianId)
    );

    if (!technician) {
      alert("Please select a technician.");
      return;
    }

    const repairs = JSON.parse(localStorage.getItem("repairs")) || [];

    const updated = repairs.map((item) =>
      String(item.id) === String(id)
        ? {
            ...item,
            technicianId: technician.id,
            technicianName: technician.name,
            status: "Assigned",
            updatedAt: new Date().toISOString()
          }
        : item
    );

    localStorage.setItem("repairs", JSON.stringify(updated));

    alert("Technician assigned successfully!");
    navigate("/receptionist/repairs");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Assign Technician</h2>

        <Link to="/receptionist/repairs" className="btn btn-secondary">
          Back
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="form-card">
        <div className="form-group">
          <label>Select Technician</label>

          <select
            value={technicianId}
            onChange={(e) => setTechnicianId(e.target.value)}
            required
          >
            <option value="">Choose Technician</option>

            {technicians.map((technician) => (
              <option key={technician.id} value={technician.id}>
                {technician.name} - {technician.specialization || "General"}
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Assign Technician
          </button>

          <Link to="/receptionist/repairs" className="btn btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default AssignTechnician;
