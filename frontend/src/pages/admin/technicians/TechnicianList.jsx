import React from "react";
import { useNavigate } from "react-router-dom";
import EntityPage from "../../../components/EntityPage";
import {
  getAllTechnicians,
  deleteTechnician
} from "../../../services/technicianService";

const TechnicianList = () => {
  const navigate = useNavigate();

  const columns = [
    { key: "name", label: "Technician Name" },
    { key: "phone", label: "Phone" },
    { key: "specialization", label: "Specialization" },
    { key: "experience", label: "Experience (years)" }
  ];

  return (
    <EntityPage
      title="Technician Management"
      columns={columns}
      getData={getAllTechnicians}
      onAdd={() => navigate("/admin/technicians/add")}
      onEdit={(item) =>
        navigate(`/admin/technicians/edit/${item._id}`)
      }
      onView={(item) =>
        navigate(`/admin/technicians/view/${item._id}`)
      }
      onDelete={deleteTechnician}
    />
  );
};

export default TechnicianList;
