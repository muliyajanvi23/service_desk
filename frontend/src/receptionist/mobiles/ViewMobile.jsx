
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const ViewMobile = () => {
  const { id } = useParams();
  const [mobile, setMobile] = useState(null);

  useEffect(() => {
    const mobiles =
      JSON.parse(localStorage.getItem("mobiles")) || [];

    const selected = mobiles.find(
      (item) => String(item.id) === String(id)
    );

    setMobile(selected || null);
  }, [id]);

  if (!mobile) {
    return (
      <div className="page-container">
        <h2>Mobile Not Found</h2>
        <Link to="/receptionist/mobiles" className="btn btn-secondary">
          Back
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Mobile Details</h2>
        <Link to="/receptionist/mobiles" className="btn btn-secondary">
          Back
        </Link>
      </div>

      <div className="form-card">
        <div className="details-grid">
          <div>
            <strong>Customer Name</strong>
            <p>{mobile.customerName || "N/A"}</p>
          </div>

          <div>
            <strong>Brand</strong>
            <p>{mobile.brand}</p>
          </div>

          <div>
            <strong>Model</strong>
            <p>{mobile.model}</p>
          </div>

          <div>
            <strong>IMEI Number</strong>
            <p>{mobile.imei || "N/A"}</p>
          </div>

          <div>
            <strong>Mobile ID</strong>
            <p>{mobile.id}</p>
          </div>
        </div>

        <Link
          to={`/receptionist/mobiles/edit/${mobile.id}`}
          className="btn btn-primary"
        >
          Edit Mobile
        </Link>
      </div>
    </div>
  );
};

export default ViewMobile;
