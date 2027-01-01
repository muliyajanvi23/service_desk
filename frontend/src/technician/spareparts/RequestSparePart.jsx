import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const RequestSparePart = () => {
  const navigate = useNavigate();

  const [spareParts, setSpareParts] = useState([]);

  const [formData, setFormData] = useState({
    sparePartId: "",
    partName: "",
    quantity: 1,
    repairId: "",
    reason: "",
  });

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("spareParts") || "[]"
    );

    setSpareParts(data);
  }, []);

  const handlePartChange = (e) => {
    const selectedPart = spareParts.find(
      (part) => String(part.id) === e.target.value
    );

    setFormData({
      ...formData,
      sparePartId: e.target.value,
      partName: selectedPart?.partName || "",
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const requests = JSON.parse(
      localStorage.getItem("sparePartRequests") || "[]"
    );

    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const newRequest = {
      id: Date.now().toString(),
      technicianId: user.id,
      technicianName: user.name,
      ...formData,
      quantity: Number(formData.quantity),
      status: "Pending",
      requestDate: new Date().toISOString().split("T")[0],
    };

    localStorage.setItem(
      "sparePartRequests",
      JSON.stringify([...requests, newRequest])
    );

    alert("Spare part request submitted successfully!");

    navigate("/technician/spareparts");
  };

  return (
    <div className="page-container">
      <h2>Request Spare Part</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Select Spare Part</label>

          <select
            value={formData.sparePartId}
            onChange={handlePartChange}
            required
          >
            <option value="">Select Part</option>

            {spareParts.map((part) => (
              <option key={part.id} value={part.id}>
                {part.partName} - Stock: {part.quantity || 0}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Part Name</label>

          <input
            type="text"
            value={formData.partName}
            readOnly
          />
        </div>

        <div className="form-group">
          <label>Quantity</label>

          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            min="1"
            required
          />
        </div>

        <div className="form-group">
          <label>Repair ID</label>

          <input
            type="text"
            name="repairId"
            value={formData.repairId}
            onChange={handleChange}
            placeholder="Enter repair ID"
            required
          />
        </div>

        <div className="form-group">
          <label>Reason</label>

          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            placeholder="Why do you need this spare part?"
            required
          />
        </div>

        <button type="submit">
          Submit Request
        </button>

        <button
          type="button"
          onClick={() => navigate("/technician/spareparts")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default RequestSparePart;