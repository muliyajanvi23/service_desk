import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../services/api";

const AddCategory = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    categoryName: "",
    description: ""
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
      await api.post("/categories", formData);

      alert("Category added successfully!");

      navigate("/admin/categories");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Category creation failed."
      );
    }
  };

  return (
    <div className="form-container">
      <h2>Add Category</h2>

      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Category Name</label>

        <input
          name="categoryName"
          value={formData.categoryName}
          onChange={handleChange}
          placeholder="Enter category name"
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

        <button type="submit">
          Save Category
        </button>
      </form>
    </div>
  );
};

export default AddCategory;