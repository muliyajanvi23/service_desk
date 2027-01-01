
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const ViewCustomer = () => {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    const customers =
      JSON.parse(localStorage.getItem("customers")) || [];

    const selected = customers.find(
      (item) => String(item.id) === String(id)
    );

    setCustomer(selected || null);
  }, [id]);

  if (!customer) {
    return (
      <div className="page-container">
        <h2>Customer Not Found</h2>
        <Link to="/receptionist/customers" className="btn btn-secondary">
          Back
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Customer Details</h2>
        <Link to="/receptionist/customers" className="btn btn-secondary">
          Back
        </Link>
      </div>

      <div className="form-card">
        <div className="details-grid">
          <div>
            <strong>Name</strong>
            <p>{customer.name}</p>
          </div>

          <div>
            <strong>Phone</strong>
            <p>{customer.phone}</p>
          </div>

          <div>
            <strong>Email</strong>
            <p>{customer.email || "N/A"}</p>
          </div>

          <div>
            <strong>Address</strong>
            <p>{customer.address || "N/A"}</p>
          </div>

          <div>
            <strong>Customer ID</strong>
            <p>{customer.id}</p>
          </div>
        </div>

        <Link
          to={`/receptionist/customers/edit/${customer.id}`}
          className="btn btn-primary"
        >
          Edit Customer
        </Link>
      </div>
    </div>
  );
};

export default ViewCustomer;
