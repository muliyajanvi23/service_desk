import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import userService from "../../../services/userService";

const ViewReceptionist = () => {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    userService.getUserById(id)
      .then((response) => {
        const data =
          response.data?.data ||
          response.data?.user ||
          response.data;

        if (data.role !== "receptionist") {
          setError("Receptionist not found.");
          return;
        }

        setUser(data);
      })
      .catch(() => setError("Receptionist not found."));
  }, [id]);

  if (error) return <p className="error-text">{error}</p>;
  if (!user) return <p>Loading...</p>;

  return (
    <div className="details-container">
      <h2>Receptionist Details</h2>

      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>

      <Link to="/admin/receptionists">
        Back to Receptionists
      </Link>
    </div>
  );
};

export default ViewReceptionist;
