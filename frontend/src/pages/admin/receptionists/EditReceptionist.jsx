import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getUserById,
  updateUser
} from "../../../services/userService";

const EditReceptionist = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: ""
  });

  const [error, setError] = useState("");

  useEffect(() => {
    loadReceptionist();
  }, [id]);

  const loadReceptionist = async () => {
    try {
      const response = await getUserById(id);

      const user =
        response.data?.data ||
        response.data?.user ||
        response.data;

      if (user.role !== "receptionist") {
        setError("Receptionist not found.");
        return;
      }

      setFormData({
        name: user.name || "",
        email: user.email || ""
      });
    } catch (err) {
      setError("Unable to load receptionist.");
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

      alert("Receptionist updated successfully!");

      navigate("/admin/receptionists");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Update failed."
      );
    }
  };

  return (
    <div className="form-container">
      <h2>Edit Receptionist</h2>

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

        <button type="submit">
          Update Receptionist
        </button>
      </form>
    </div>
  );
};

export default EditReceptionist;