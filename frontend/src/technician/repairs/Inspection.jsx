import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Inspection = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    inspectionDetails: "",
    issueFound: "",
    estimatedCost: "",
    estimatedTime: "",
    notes: "",
  });

  useEffect(() => {
    const repairs = JSON.parse(
      localStorage.getItem("repairs") || "[]"
    );

    const repair = repairs.find(
      (item) => String(item.id) === String(id)
    );

    if (repair) {
      setFormData({
        inspectionDetails: repair.inspectionDetails || "",
        issueFound: repair.issueFound || "",
        estimatedCost: repair.estimatedCost || "",
        estimatedTime: repair.estimatedTime || "",
        notes: repair.notes || "",
      });
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const repairs = JSON.parse(
      localStorage.getItem("repairs") || "[]"
    );

    const updatedRepairs = repairs.map((repair) =>
      String(repair.id) === String(id)
        ? {
            ...repair,
            ...formData,
          }
        : repair
    );

    localStorage.setItem(
      "repairs",
      JSON.stringify(updatedRepairs)
    );

    alert("Inspection details saved successfully!");

    navigate(`/technician/repairs/view/${id}`);
  };

  return (
    <div className="page-container">
      <h2>Repair Inspection</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Inspection Details</label>
          <textarea
            name="inspectionDetails"
            value={formData.inspectionDetails}
            onChange={handleChange}
            placeholder="Enter inspection details"
            required
          />
        </div>

        <div className="form-group">
          <label>Issue Found</label>
          <input
            type="text"
            name="issueFound"
            value={formData.issueFound}
            onChange={handleChange}
            placeholder="Enter issue found"
            required
          />
        </div>

        <div className="form-group">
          <label>Estimated Cost</label>
          <input
            type="number"
            name="estimatedCost"
            value={formData.estimatedCost}
            onChange={handleChange}
            min="0"
          />
        </div>

        <div className="form-group">
          <label>Estimated Time</label>
          <input
            type="text"
            name="estimatedTime"
            value={formData.estimatedTime}
            onChange={handleChange}
            placeholder="Example: 2 Days"
          />
        </div>

        <div className="form-group">
          <label>Additional Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
          />
        </div>

        <button type="submit">
          Save Inspection
        </button>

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

export default Inspection;