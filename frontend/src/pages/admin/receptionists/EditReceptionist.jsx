
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import userService from "../../../services/userService";

const EditReceptionist = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadReceptionist();
  }, [id]);

  const loadReceptionist = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await userService.getUserById(id);

      const user =
        response.data?.data ||
        response.data?.user ||
        response.data;

      if (!user || user.role !== "receptionist") {
        setError("Receptionist not found.");
        return;
      }

      setFormData({
        name: user.name || "",
        email: user.email || ""
      });

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load receptionist."
      );
    } finally {
      setLoading(false);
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
      setError("");

      await userService.updateUser(id, formData);

      alert("Receptionist updated successfully!");

      navigate("/admin/receptionists");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Update failed."
      );
    }
  };

  if (loading) {
    return <p>Loading receptionist...</p>;
  }

  return (
    <div className="form-container">

      <h2>Edit Receptionist</h2>

      {error && (
        <p className="error-text">{error}</p>
      )}

      <form onSubmit={handleSubmit}>

        <label>Name</label>

        <input
          type="text"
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

        <button
          type="button"
          onClick={() => navigate("/admin/receptionists")}
        >
          Cancel
        </button>

      </form>

    </div>
  );
};

export default EditReceptionist;
