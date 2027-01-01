import React from "react";
import { Link, useParams } from "react-router-dom";

const TrackRepair = () => {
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
        <h2>Repair Not Found</h2>

        <Link to="/customer/repairs">
          Back to My Repairs
        </Link>
      </div>
    );
  }

  const steps = [
    "Pending",
    "Assigned",
    "In Progress",
    "Waiting for Parts",
    "Completed",
    "Delivered",
  ];

  const currentIndex = steps.indexOf(repair.status);

  return (
    <div className="page-container">
      <h2>Track Your Repair</h2>

      <div className="details-card">
        <p>
          <strong>Repair ID:</strong> {repair.id}
        </p>

        <p>
          <strong>Mobile:</strong>{" "}
          {repair.mobileBrand} {repair.mobileModel}
        </p>

        <p>
          <strong>Problem:</strong> {repair.problem}
        </p>

        <p>
          <strong>Technician:</strong>{" "}
          {repair.technicianName || "Not assigned"}
        </p>

        <p>
          <strong>Current Status:</strong> {repair.status}
        </p>

        <p>
          <strong>Repair Cost:</strong> ₹
          {repair.repairCost || 0}
        </p>
      </div>

      <h3>Repair Progress</h3>

      {repair.status === "Cancelled" ? (
        <p>This repair request has been cancelled.</p>
      ) : (
        <ol>
          {steps.map((step, index) => (
            <li
              key={step}
              style={{
                padding: "10px",
                fontWeight:
                  index <= currentIndex ? "bold" : "normal",
                color:
                  index <= currentIndex ? "green" : "gray",
              }}
            >
              {step}
              {index <= currentIndex ? " ✓" : ""}
            </li>
          ))}
        </ol>
      )}

      <Link to="/customer/repairs">
        <button>Back to My Repairs</button>
      </Link>
    </div>
  );
};

export default TrackRepair;