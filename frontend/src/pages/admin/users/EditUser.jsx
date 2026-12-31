import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getUserById,
  updateUser
} from "../../../services/userService";

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "receptionist"
  });

  const [error, setError] = useState("");

  useEffect(() => {
    loadUser();
  }, [id]);

  const loadUser = async () => {
    try {
      const response = await getUserById(id);

      const user =
        response.data?.data ||
        response.data?.user ||
        response.data;

      setFormData({
        name: user.name || "",
        email: user.email || "",
        role: user.role || "receptionist"
      });
    } catch (err) {
      setError("User data could not be loaded.");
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
      await updateUser(id, formData);
      alert("User updated successfully!");
      navigate("/admin/users");
    } catch (err) {
      setError(
        err.response?.data?.message || "Update failed."
      );
    }
  };

  return (
    <div className="form-container">
      <h2>Edit User</h2>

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

        <button type="submit">Update User</button>
      </form>
    </div>
  );
};

export default EditUser;