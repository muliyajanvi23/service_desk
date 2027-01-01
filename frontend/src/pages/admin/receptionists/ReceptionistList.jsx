
import React from "react";
import { useNavigate } from "react-router-dom";
import EntityPage from "../../../components/EntityPage";
import userService from "../../../services/userService";

const ReceptionistList = () => {
  const navigate = useNavigate();

  const getReceptionists = async () => {
    const response = await userService.getUsers();

    const users =
      response.data?.data ||
      response.data?.users ||
      response.data ||
      [];

    return {
      data: users.filter(
        (user) => user.role === "receptionist"
      )
    };
  };

  const columns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "role", label: "Role" }
  ];

  return (
    <EntityPage
      title="Receptionist Management"
      columns={columns}
      getData={getReceptionists}
      onAdd={() => navigate("/admin/receptionists/add")}
      onEdit={(item) =>
        navigate(`/admin/receptionists/edit/${item._id}`)
      }
      onView={(item) =>
        navigate(`/admin/receptionists/view/${item._id}`)
      }
      onDelete={(id) => userService.deleteUser(id)}
    />
  );
};

export default ReceptionistList;
