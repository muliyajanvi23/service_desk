
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const RepairTracking = () => {
  const { id } = useParams();

  const [repair, setRepair] = useState(null);

  useEffect(() => {
    const repairs =
      JSON.parse(localStorage.getItem("repairs")) || [];

    const selectedRepair = repairs.find(
      (item) => String(item.id) === String(id)
    );

    setRepair(selectedRepair || null);
  }, [id]);

  const repairSteps = [
    "Pending",
    "Assigned",
    "In Progress",
    "Waiting for Parts",
    "Completed",
    "Delivered"
  ];

  if (!repair) {
    return (
      <div className="page-container">
        <h2>Repair Not Found</h2>

        <Link
          to="/receptionist/repairs"
          className="btn btn-secondary"
        >
          Back to Repairs
        </Link>
      </div>
    );
  }

  const currentStep = repairSteps.indexOf(repair.status);

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2>Repair Tracking</h2>
          <p>Track the current repair progress</p>
        </div>

        <Link
          to="/receptionist/repairs"
          className="btn btn-secondary"
        >
          Back
        </Link>
      </div>

      <div className="form-card">
        <div className="details-grid">
          <div>
            <strong>Repair ID</strong>
            <p>{repair.id}</p>
          </div>

          <div>
            <strong>Customer Name</strong>
            <p>{repair.customerName || "N/A"}</p>
          </div>

          <div>
            <strong>Mobile</strong>
            <p>
              {repair.mobileBrand || ""} {repair.mobileModel || ""}
            </p>
          </div>

          <div>
            <strong>Technician</strong>
            <p>{repair.technicianName || "Not Assigned"}</p>
          </div>

          <div>
            <strong>Current Status</strong>
            <p>{repair.status || "Pending"}</p>
          </div>
        </div>

        <h3>Repair Progress</h3>

        <div className="repair-tracking">
          {repairSteps.map((step, index) => (
            <div
              key={step}
              className={`tracking-step ${
                currentStep >= index && currentStep !== -1
                  ? "completed"
                  : ""
              }`}
            >
              <div className="tracking-circle">
                {currentStep >= index && currentStep !== -1
                  ? "✓"
                  : index + 1}
              </div>

              <div className="tracking-label">
                {step}
              </div>
            </div>
          ))}
        </div>

        {repair.status === "Cancelled" && (
          <p className="text-danger">
            This repair request has been cancelled.
          </p>
        )}

        <div className="form-group">
          <strong>Repair Problem</strong>
          <p>{repair.problem || "N/A"}</p>
        </div>

        <div className="form-group">
          <strong>Repair Notes</strong>
          <p>{repair.notes || "No notes available"}</p>
        </div>

        <div className="form-group">
          <strong>Repair Cost</strong>
          <p>₹{repair.repairCost || 0}</p>
        </div>

        <Link
          to={`/receptionist/repairs/update/${repair.id}`}
          className="btn btn-primary"
        >
          Update Repair Status
        </Link>
      </div>
    </div>
  );
};

export default RepairTracking;
