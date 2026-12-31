import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createService } from "../../../services/serviceService";

const AddService = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    serviceName: "",
    description: "",
    price: ""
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
      await createService({
        ...formData,
        price: Number(formData.price)
      });

      alert("Service added successfully!");
      navigate("/admin/services");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Service creation failed."
      );
    }
  };

  return (
    <div className="form-container">
      <h2>Add Service</h2>

      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Service Name</label>
        <input
          name="serviceName"
          value={formData.serviceName}
          onChange={handleChange}
          placeholder="Enter service name"
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter description"
          required
        />

        <label>Price (₹)</label>
        <input
          type="number"
          name="price"
          min="0"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <button type="submit">Save Service</button>
      </form>
    </div>
  );
};

export default AddService;