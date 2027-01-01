import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  getTechnicianById
} from "../../../services/technicianService";

const ViewTechnician = () => {
  const { id } = useParams();

  const [technician, setTechnician] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getTechnicianById(id)
      .then((response) => {
        setTechnician(
          response.data?.data ||
          response.data?.technician ||
          response.data
        );
      })
      .catch(() => setError("Technician not found."));
  }, [id]);

  if (error) return <p className="error-text">{error}</p>;
  if (!technician) return <p>Loading technician...</p>;

  return (
    <div className="details-container">
      <h2>Technician Details</h2>

      <p><strong>Name:</strong> {technician.name}</p>
      <p><strong>Phone:</strong> {technician.phone}</p>
      <p>
        <strong>Specialization:</strong>{" "}
        {technician.specialization}
      </p>
      <p><strong>Experience:</strong> {technician.experience} years</p>

      <Link to="/admin/technicians">
        Back to Technicians
      </Link>
    </div>
  );
};

export default ViewTechnician;
