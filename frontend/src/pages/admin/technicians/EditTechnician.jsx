import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getTechnicianById,
  updateTechnician
} from "../../../services/technicianService";

const EditTechnician = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    specialization: "",
    experience: ""
  });

  const [error, setError] = useState("");

  useEffect(() => {
    loadTechnician();
  }, [id]);

  const loadTechnician = async () => {
    try {
      const response = await getTechnicianById(id);

      const technician =
        response.data?.data ||
        response.data?.technician ||
        response.data;

      setFormData({
        name: technician.name || "",
        phone: technician.phone || "",
        specialization: technician.specialization || "",
        experience: technician.experience ?? ""
      });
    } catch (err) {
      setError("Technician not found.");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateTechnician(id, formData);

      alert("Technician updated successfully!");

      navigate("/admin/technicians");
    } catch (err) {
      setError(
        err.message ||
        "Technician update failed."
      );
    }
  };

  return (
    <div className="form-container">
      <h2>Edit Technician</h2>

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
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <label>Specialization</label>
        <input
          name="specialization"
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

        <button type="submit">Update Technician</button>
      </form>
    </div>
  );
};

export default EditTechnician;
