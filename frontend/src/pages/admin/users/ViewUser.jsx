import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getUserById } from "../../../services/userService";

const ViewUser = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getUserById(id)
      .then((response) => {
        setUser(
          response.data?.data ||
          response.data?.user ||
          response.data
        );
      })
      .catch(() => setError("User not found."));
  }, [id]);

  if (error) return <p className="error-text">{error}</p>;
  if (!user) return <p>Loading user...</p>;

  return (
    <div className="details-container">
      <h2>User Details</h2>

      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>

      <Link to="/admin/users">Back to Users</Link>
    </div>
  );
};

export default ViewUser;