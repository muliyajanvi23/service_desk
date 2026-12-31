import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../../../services/userService";

const AddUser = () => {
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
      await createUser(formData);
      alert("User added successfully!");
      navigate("/admin/users");
    } catch (err) {
      setError(
        err.response?.data?.message || "User creation failed."
      );
    }
  };

  return (
    <div className="form-container">
      <h2>Add User</h2>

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

        <label>Role</label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
        >
          <option value="admin">Admin</option>
          <option value="receptionist">Receptionist</option>
          <option value="technician">Technician</option>
        </select>

        <button type="submit">Save User</button>
      </form>
    </div>
  );
};

export default AddUser;