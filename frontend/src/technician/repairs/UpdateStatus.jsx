import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const UpdateStatus = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [status, setStatus] = useState("Pending");
  const [notes, setNotes] = useState("");

  const statusOptions = [
    "Pending",
    "Assigned",
    "In Progress",
    "Waiting for Parts",
    "Completed",
  ];

  useEffect(() => {
    const repairs = JSON.parse(
      localStorage.getItem("repairs") || "[]"
    );

    const repair = repairs.find(
      (item) => String(item.id) === String(id)
    );

    if (repair) {
      setStatus(repair.status || "Pending");
      setNotes(repair.notes || "");
    }
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const repairs = JSON.parse(
      localStorage.getItem("repairs") || "[]"
    );

    const updatedRepairs = repairs.map((repair) =>
      String(repair.id) === String(id)
        ? {
            ...repair,
            status,
            notes,
            updatedAt: new Date().toISOString(),
          }
        : repair
    );

    localStorage.setItem(
      "repairs",
      JSON.stringify(updatedRepairs)
    );

    alert("Repair status updated successfully!");

    navigate("/technician/repairs");
  };

  return (
    <div className="page-container">
      <h2>Update Repair Status</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Repair Status</label>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            required
          >
            {statusOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Repair Notes</label>

          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Enter repair progress details"
          />
        </div>

        <button type="submit">Update Status</button>

        <button
          type="button"
          onClick={() => navigate("/technician/repairs")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default UpdateStatus;