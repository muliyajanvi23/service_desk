import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../services/api";

const EditCategory = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    categoryName: "",
    description: ""
  });

  const [error, setError] = useState("");

  useEffect(() => {
    loadCategory();
  }, [id]);

  const loadCategory = async () => {
    try {
      const response = await api.get(`/categories/${id}`);

      const category =
        response.data?.data ||
        response.data?.category ||
        response.data;

      setFormData({
        categoryName: category.categoryName || "",
        description: category.description || ""
      });
    } catch (err) {
      setError("Category not found.");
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
      await api.put(`/categories/${id}`, formData);

      alert("Category updated successfully!");

      navigate("/admin/categories");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Category update failed."
      );
    }
  };

  return (
    <div className="form-container">
      <h2>Edit Category</h2>

      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Category Name</label>

        <input
          name="categoryName"
          value={formData.categoryName}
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

        <button type="submit">
          Update Category
        </button>
      </form>
    </div>
  );
};

export default EditCategory;