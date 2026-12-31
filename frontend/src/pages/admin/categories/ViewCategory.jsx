import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../../services/api";

const ViewCategory = () => {
  const { id } = useParams();

  const [category, setCategory] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/categories/${id}`)
      .then((response) => {
        setCategory(
          response.data?.data ||
          response.data?.category ||
          response.data
        );
      })
      .catch(() => setError("Category not found."));
  }, [id]);

  if (error) return <p className="error-text">{error}</p>;
  if (!category) return <p>Loading category...</p>;

  return (
    <div className="details-container">
      <h2>Category Details</h2>

      <p>
        <strong>Category Name:</strong>{" "}
        {category.categoryName}
      </p>

      <p>
        <strong>Description:</strong>{" "}
        {category.description}
      </p>

      <Link to="/admin/categories">
        Back to Categories
      </Link>
    </div>
  );
};

export default ViewCategory;