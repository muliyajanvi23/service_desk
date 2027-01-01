import React from "react";
import { Link, useParams } from "react-router-dom";

const RepairHistory = () => {
  const { id } = useParams();

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  const repairs = JSON.parse(
    localStorage.getItem("repairs") || "[]"
  );

  const repair = repairs.find(
    (item) =>
      String(item.id) === String(id) &&
      String(item.customerId) === String(user.id)
  );

  if (!repair) {
    return (
      <div className="page-container">
        <h2>Repair History Not Found</h2>

        <Link to="/customer/repairs">
          Back to My Repairs
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h2>Repair History</h2>

      <div className="details-card">
        <p>
          <strong>Repair ID:</strong> {repair.id}
        </p>

        <p>
          <strong>Customer:</strong> {repair.customerName}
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
          <strong>Description:</strong>{" "}
          {repair.description || "N/A"}
        </p>

        <p>
          <strong>Technician:</strong>{" "}
          {repair.technicianName || "Not assigned"}
        </p>

        <p>
          <strong>Inspection Details:</strong>{" "}
          {repair.inspectionDetails || "Not available"}
        </p>

        <p>
          <strong>Issue Found:</strong>{" "}
          {repair.issueFound || "Not available"}
        </p>

        <p>
          <strong>Technician Notes:</strong>{" "}
          {repair.technicianNotes || repair.notes || "No notes"}
        </p>

        <p>
          <strong>Current Status:</strong> {repair.status}
        </p>

        <p>
          <strong>Repair Cost:</strong> ₹
          {repair.repairCost || 0}
        </p>

        <p>
          <strong>Request Date:</strong>{" "}
          {repair.createdAt
            ? new Date(repair.createdAt).toLocaleDateString()
            : "N/A"}
        </p>
      </div>

      <Link to="/customer/repairs">
        <button>Back</button>
      </Link>

      <Link to={`/customer/repairs/track/${repair.id}`}>
        <button>Track Repair</button>
      </Link>
    </div>
  );
};

export default RepairHistory;