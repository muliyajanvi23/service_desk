import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCustomer } from "../../../services/customerService";

const AddCustomer = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: ""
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
      await createCustomer(formData);

      alert("Customer added successfully!");

      navigate("/admin/customers");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Customer creation failed."
      );
    }
  };

  return (
    <div className="form-container">
      <h2>Add Customer</h2>

      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Customer Name</label>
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

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <label>Address</label>
        <textarea
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <button type="submit">Save Customer</button>
      </form>
    </div>
  );
};

export default AddCustomer;