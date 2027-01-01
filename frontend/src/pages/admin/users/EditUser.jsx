
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "receptionist"
  });

  useEffect(() => {
    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const selectedUser = users.find(
      (user) => String(user.id) === String(id)
    );

    if (selectedUser) {
      setFormData({
        name: selectedUser.name || "",
        email: selectedUser.email || "",
        password: selectedUser.password || "",
        role: selectedUser.role || "receptionist"
      });
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const emailExists = users.some(
      (user) =>
        user.email === formData.email &&
        String(user.id) !== String(id)
    );

    if (emailExists) {
      alert("Email already exists!");
      return;
    }

    const updatedUsers = users.map((user) =>
      String(user.id) === String(id)
        ? { ...user, ...formData }
        : user
    );

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    alert("User updated successfully!");
    navigate("/admin/users");
  };

  return (
    <div className="page-container">
      <h2>Edit User</h2>

      <form onSubmit={handleSubmit} className="form-container">

        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Role</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          >
            <option value="admin">Admin</option>
            <option value="receptionist">Receptionist</option>
            <option value="technician">Technician</option>
            <option value="customer">Customer</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          Update User
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate("/admin/users")}
        >
          Cancel
        </button>

      </form>
    </div>
  );
};

export default EditUser;
