
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaUserCog, FaSave, FaArrowLeft } from "react-icons/fa";

function AssignTechnician() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [technicians, setTechnicians] = useState([]);
  const [repairs, setRepairs] = useState([]);
  const [technicianId, setTechnicianId] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const savedRepairs = JSON.parse(
      localStorage.getItem("repairs") || "[]"
    );

    const savedTechnicians = JSON.parse(
      localStorage.getItem("technicians") || "[]"
    );

    const selectedRepair = savedRepairs.find(
      (item) => String(item.id) === String(id)
    );

    setRepairs(savedRepairs);
    setTechnicians(savedTechnicians);

    if (selectedRepair) {
      setTechnicianId(selectedRepair.technicianId || "");
    } else {
      setError("Repair not found.");
    }
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!technicianId) {
      setError("Please select a technician.");
      return;
    }

    const selectedTechnician = technicians.find(
      (item) => String(item.id) === String(technicianId)
    );

    if (!selectedTechnician) {
      setError("Selected technician not found.");
      return;
    }

    const updatedRepairs = repairs.map((repair) =>
      String(repair.id) === String(id)
        ? {
            ...repair,
            technicianId: selectedTechnician.id,
            technicianName: selectedTechnician.name
          }
        : repair
    );

    localStorage.setItem(
      "repairs",
      JSON.stringify(updatedRepairs)
    );

    alert("Technician assigned successfully!");

    navigate("/admin/repairs");
  };

  return (
    <div className="container">
      <h2 className="page-title">Assign Technician</h2>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>
              <FaUserCog /> Select Technician *
            </label>

            <select
              value={technicianId}
              onChange={(e) => {
                setTechnicianId(e.target.value);
                setError("");
              }}
              required
            >
              <option value="">-- Select Technician --</option>

              {technicians.map((technician) => (
                <option
                  key={technician.id}
                  value={technician.id}
                >
                  {technician.name}
                  {technician.specialization
                    ? ` - ${technician.specialization}`
                    : ""}
                </option>
              ))}
            </select>
          </div>

          {technicians.length === 0 && (
            <p style={{ color: "red", marginBottom: "15px" }}>
              No technicians found. Please add a technician first.
            </p>
          )}

          {error && (
            <p style={{ color: "red", marginBottom: "15px" }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            className="primary-btn"
            disabled={technicians.length === 0}
          >
            <FaSave /> Assign Technician
          </button>

          <button
            type="button"
            className="cancel-btn"
            style={{ marginLeft: "10px" }}
            onClick={() => navigate("/admin/repairs")}
          >
            <FaArrowLeft /> Back
          </button>
        </form>
      </div>
    </div>
  );
}

export default AssignTechnician;
