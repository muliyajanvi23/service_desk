import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getServiceById } from "../../../services/serviceService";

const ViewService = () => {
  const { id } = useParams();

  const [service, setService] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getServiceById(id)
      .then((response) => {
        setService(
          response.data?.data ||
          response.data?.service ||
          response.data
        );
      })
      .catch(() => setError("Service not found."));
  }, [id]);

  if (error) return <p className="error-text">{error}</p>;
  if (!service) return <p>Loading service...</p>;

  return (
    <div className="details-container">
      <h2>Service Details</h2>

      <p>
        <strong>Service Name:</strong> {service.serviceName}
      </p>

      <p>
        <strong>Description:</strong> {service.description}
      </p>

      <p>
        <strong>Price:</strong> ₹{service.price}
      </p>

      <Link to="/admin/services">Back to Services</Link>
    </div>
  );
};

export default ViewService;