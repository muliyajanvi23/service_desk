import React from "react";
import { Link, useParams } from "react-router-dom";

const ViewRepair = () => {
  const { id } = useParams();

  const repairs = JSON.parse(
    localStorage.getItem("repairs") || "[]"
  );

  const repair = repairs.find(
    (item) => String(item.id) === String(id)
  );

  if (!repair) {
    return (
      <div className="page-container">
        <h2>Repair Not Found</h2>
        <Link to="/technician/repairs">
          Back to My Repairs
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h2>Repair Details</h2>

      <div className="details-card">
        <p>
          <strong>Repair ID:</strong> {repair.id}
        </p>

        <p>
          <strong>Customer Name:</strong>{" "}
          {repair.customerName}
        </p>

        <p>
          <strong>Mobile:</strong>{" "}
          {repair.mobileBrand} {repair.mobileModel}
        </p>

        <p>
          <strong>IMEI:</strong> {repair.imei || "N/A"}
        </p>

        <p>
          <strong>Problem:</strong> {repair.problem}
        </p>

        <p>
          <strong>Technician:</strong>{" "}
          {repair.technicianName || "Not assigned"}
        </p>

        <p>
          <strong>Status:</strong> {repair.status}
        </p>

        <p>
          <strong>Repair Cost:</strong> ₹
          {repair.repairCost || 0}
        </p>

        <p>
          <strong>Notes:</strong> {repair.notes || "No notes"}
        </p>
      </div>

      <Link to="/technician/repairs">
        <button>Back</button>
      </Link>

      <Link to={`/technician/repairs/inspection/${repair.id}`}>
        <button>Inspection</button>
      </Link>
    </div>
  );
};

export default ViewRepair;