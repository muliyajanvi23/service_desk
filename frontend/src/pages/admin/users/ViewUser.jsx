
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const ViewUser = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const selectedUser = users.find(
      (item) => String(item.id) === String(id)
    );

    setUser(selectedUser || null);
  }, [id]);

  if (!user) {
    return (
      <div className="page-container">
        <h2>User Not Found</h2>

        <Link to="/admin/users" className="btn btn-primary">
          Back to Users
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container">

      <div className="page-header">
        <h2>User Details</h2>

        <Link to="/admin/users" className="btn btn-secondary">
          Back
        </Link>
      </div>

      <div className="details-card">

        <div className="detail-row">
          <strong>User ID:</strong>
          <span>{user.id}</span>
        </div>

        <div className="detail-row">
          <strong>Name:</strong>
          <span>{user.name}</span>
        </div>

        <div className="detail-row">
          <strong>Email:</strong>
          <span>{user.email}</span>
        </div>

        <div className="detail-row">
          <strong>Role:</strong>
          <span>{user.role}</span>
        </div>

        <div className="detail-row">
          <strong>Status:</strong>
          <span>Active</span>
        </div>

        <Link
          to={`/admin/users/edit/${user.id}`}
          className="btn btn-warning"
        >
          Edit User
        </Link>

      </div>

    </div>
  );
};

export default ViewUser;
