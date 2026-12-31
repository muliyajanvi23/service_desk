import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getCustomerById } from "../../../services/customerService";

const ViewCustomer = () => {
  const { id } = useParams();

  const [customer, setCustomer] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getCustomerById(id)
      .then((response) => {
        setCustomer(
          response.data?.data ||
          response.data?.customer ||
          response.data
        );
      })
      .catch(() => setError("Customer not found."));
  }, [id]);

  if (error) return <p className="error-text">{error}</p>;
  if (!customer) return <p>Loading customer...</p>;

  return (
    <div className="details-container">
      <h2>Customer Details</h2>

      <p><strong>Name:</strong> {customer.name}</p>
      <p><strong>Phone:</strong> {customer.phone}</p>
      <p><strong>Email:</strong> {customer.email || "-"}</p>
      <p><strong>Address:</strong> {customer.address}</p>

      <Link to="/admin/customers">Back to Customers</Link>
    </div>
  );
};

export default ViewCustomer;