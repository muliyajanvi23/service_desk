import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const NewRepairRequest = () => {
  const navigate = useNavigate();

  const [mobiles, setMobiles] = useState([]);

  const [formData, setFormData] = useState({
    mobileId: "",
    problem: "",
    description: "",
  });

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const allMobiles = JSON.parse(
      localStorage.getItem("mobiles") || "[]"
    );

    const customerMobiles = allMobiles.filter(
      (mobile) =>
        String(mobile.customerId) === String(user.id)
    );

    setMobiles(customerMobiles);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const selectedMobile = mobiles.find(
      (mobile) => String(mobile.id) === String(formData.mobileId)
    );

    if (!selectedMobile) {
      alert("Please select your mobile.");
      return;
    }

    const repairs = JSON.parse(
      localStorage.getItem("repairs") || "[]"
    );

    const newRepair = {
      id: Date.now().toString(),
      customerId: user.id,
      customerName: user.name,
      mobileId: selectedMobile.id,
      mobileBrand: selectedMobile.brand,
      mobileModel: selectedMobile.model,
      imei: selectedMobile.imei,
      problem: formData.problem,
      description: formData.description,
      technicianId: "",
      technicianName: "",
      status: "Pending",
      repairCost: 0,
      notes: "",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "repairs",
      JSON.stringify([...repairs, newRepair])
    );

    alert("Repair request submitted successfully!");

    navigate("/customer/repairs");
  };

  return (
    <div className="page-container">
      <h2>New Repair Request</h2>

      {mobiles.length === 0 ? (
        <>
          <p>Please add your mobile before creating a repair request.</p>
          <button
            type="button"
            onClick={() => navigate("/customer/mobiles/add")}
          >
            Add Mobile
          </button>
        </>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Mobile</label>

            <select
              name="mobileId"
              value={formData.mobileId}
              onChange={handleChange}
              required
            >
              <option value="">Select Mobile</option>

              {mobiles.map((mobile) => (
                <option key={mobile.id} value={mobile.id}>
                  {mobile.brand} {mobile.model} - {mobile.imei}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Repair Problem</label>

            <input
              type="text"
              name="problem"
              value={formData.problem}
              onChange={handleChange}
              placeholder="Example: Display not working"
              required
            />
          </div>

          <div className="form-group">
            <label>Problem Description</label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Explain your mobile problem..."
              rows="5"
              required
            />
          </div>

          <button type="submit">
            Submit Repair Request
          </button>

          <button
            type="button"
            onClick={() => navigate("/customer/repairs")}
          >
            Cancel
          </button>
        </form>
      )}
    </div>
  );
};

export default NewRepairRequest;