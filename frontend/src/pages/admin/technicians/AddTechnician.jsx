import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  createTechnician
} from "../../../services/technicianService";

const AddTechnician = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    specialization: "",
    experience: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createTechnician(formData);

      alert("Technician added successfully!");

      navigate("/admin/technicians");
    } catch (err) {
      setError(
        err.message ||
        "Technician creation failed."
      );
    }
  };

  return (
    <div className="form-container">
      <h2>Add Technician</h2>

      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Phone</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <label>Specialization</label>
        <input
          name="specialization"
          placeholder="e.g. Display, Battery, Software"
          value={formData.specialization}
          onChange={handleChange}
          required
        />

        <label>Experience (years)</label>
        <input
          type="number"
          name="experience"
          min="0"
          value={formData.experience}
          onChange={handleChange}
          required
        />

        <button type="submit">Save Technician</button>
      </form>
    </div>
  );
};

export default AddTechnician;
