import React from "react";
import { useNavigate } from "react-router-dom";
import EntityPage from "../../../components/EntityPage";
import api from "../../../services/api";

const CategoryList = () => {
  const navigate = useNavigate();

  const getCategories = () => api.get("/categories");

  const deleteCategory = (id) =>
    api.delete(`/categories/${id}`);

  const columns = [
    { key: "categoryName", label: "Category Name" },
    { key: "description", label: "Description" }
  ];

  return (
    <EntityPage
      title="Category Management"
      columns={columns}
      getData={getCategories}
      onAdd={() => navigate("/admin/categories/add")}
      onEdit={(item) =>
        navigate(`/admin/categories/edit/${item._id}`)
      }
      onView={(item) =>
        navigate(`/admin/categories/view/${item._id}`)
      }
      onDelete={deleteCategory}
    />
  );
};

export default CategoryList;