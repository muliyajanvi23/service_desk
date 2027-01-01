import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const RepairNotes = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [notes, setNotes] = useState("");

  useEffect(() => {
    const repairs = JSON.parse(
      localStorage.getItem("repairs") || "[]"
    );

    const repair = repairs.find(
      (item) => String(item.id) === String(id)
    );

    if (repair) {
      setNotes(repair.technicianNotes || "");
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
            technicianNotes: notes,
          }
        : repair
    );

    localStorage.setItem(
      "repairs",
      JSON.stringify(updatedRepairs)
    );

    alert("Repair notes saved successfully!");
    navigate(`/technician/repairs/view/${id}`);
  };

  return (
    <div className="page-container">
      <h2>Repair Notes</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Technician Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Enter repair work details..."
            rows="6"
            required
          />
        </div>

        <button type="submit">Save Notes</button>

        <button
          type="button"
          onClick={() =>
            navigate(`/technician/repairs/view/${id}`)
          }
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default RepairNotes;