import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getServiceById,
  updateService
} from "../../../services/serviceService";

const EditService = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    serviceName: "",
    description: "",
    price: ""
  });

  const [error, setError] = useState("");

  useEffect(() => {
    loadService();
  }, [id]);

  const loadService = async () => {
    try {
      const response = await getServiceById(id);

      const service =
        response.data?.data ||
        response.data?.service ||
        response.data;

      setFormData({
        serviceName: service.serviceName || "",
        description: service.description || "",
        price: service.price ?? ""
      });
    } catch (err) {
      setError("Service not found.");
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
      await updateService(id, {
        ...formData,
        price: Number(formData.price)
      });

      alert("Service updated successfully!");
      navigate("/admin/services");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Service update failed."
      );
    }
  };

  return (
    <div className="form-container">
      <h2>Edit Service</h2>

      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Service Name</label>
        <input
          name="serviceName"
          value={formData.serviceName}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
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

        <button type="submit">Update Service</button>
      </form>
    </div>
  );
};

export default EditService;