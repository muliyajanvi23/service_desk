import React from "react";
import { useNavigate } from "react-router-dom";
import EntityPage from "../../../components/EntityPage";
import {
  getAllServices,
  deleteService
} from "../../../services/serviceService";

const ServiceList = () => {
  const navigate = useNavigate();

  const columns = [
    { key: "serviceName", label: "Service Name" },
    { key: "description", label: "Description" },
    { key: "price", label: "Price (₹)" }
  ];

  return (
    <EntityPage
      title="Service Management"
      columns={columns}
      getData={getAllServices}
      onAdd={() => navigate("/admin/services/add")}
      onEdit={(item) =>
        navigate(`/admin/services/edit/${item._id}`)
      }
      onView={(item) =>
        navigate(`/admin/services/view/${item._id}`)
      }
      onDelete={deleteService}
    />
  );
};

export default ServiceList;