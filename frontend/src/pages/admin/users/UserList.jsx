import React from "react";
import { useNavigate } from "react-router-dom";
import EntityPage from "../../../components/EntityPage";
import { getAllUsers, deleteUser } from "../../../services/userService";

const UserList = () => {
  const navigate = useNavigate();

  const columns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "role", label: "Role" }
  ];

  return (
    <EntityPage
      title="User Management"
      columns={columns}
      getData={getAllUsers}
      onAdd={() => navigate("/admin/users/add")}
      onEdit={(user) =>
        navigate(`/admin/users/edit/${user._id}`)
      }
      onView={(user) =>
        navigate(`/admin/users/view/${user._id}`)
      }
      onDelete={deleteUser}
    />
  );
};

export default UserList;