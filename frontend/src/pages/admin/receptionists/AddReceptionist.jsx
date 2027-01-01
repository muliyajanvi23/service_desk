import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import userService from "../../../services/userService";
const AddReceptionist = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "receptionist"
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
     await userService.addUser(formData);

      alert("Receptionist added successfully!");

      navigate("/admin/receptionists");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Receptionist creation failed."
      );
    }
  };

  return (
    <div className="form-container">
      <h2>Add Receptionist</h2>

      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Save Receptionist
        </button>
      </form>
    </div>
  );
};

export default AddReceptionist;