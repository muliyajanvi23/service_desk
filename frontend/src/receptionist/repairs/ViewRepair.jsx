
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const ViewRepair = () => {
  const { id } = useParams();
  const [repair, setRepair] = useState(null);

  useEffect(() => {
    const repairs = JSON.parse(localStorage.getItem("repairs")) || [];

    const selected = repairs.find(
      (item) => String(item.id) === String(id)
    );

    setRepair(selected || null);
  }, [id]);

  if (!repair) {
    return (
      <div className="page-container">
        <h2>Repair Not Found</h2>
        <Link to="/receptionist/repairs" className="btn btn-secondary">
          Back
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Repair Details</h2>

        <Link to="/receptionist/repairs" className="btn btn-secondary">
          Back
        </Link>
      </div>

      <div className="form-card">
        <div className="details-grid">
          <div>
            <strong>Customer Name</strong>
            <p>{repair.customerName || "N/A"}</p>
          </div>

          <div>
            <strong>Mobile Brand</strong>
            <p>{repair.mobileBrand || "N/A"}</p>
          </div>

          <div>
            <strong>Mobile Model</strong>
            <p>{repair.mobileModel || "N/A"}</p>
          </div>

          <div>
            <strong>Problem</strong>
            <p>{repair.problem || "N/A"}</p>
          </div>

          <div>
            <strong>Technician</strong>
            <p>{repair.technicianName || "Not Assigned"}</p>
          </div>

          <div>
            <strong>Status</strong>
            <p>{repair.status || "Pending"}</p>
          </div>

          <div>
            <strong>Repair Cost</strong>
            <p>₹{repair.repairCost || 0}</p>
          </div>

          <div>
            <strong>Notes</strong>
            <p>{repair.notes || "N/A"}</p>
          </div>

          <div>
            <strong>Created Date</strong>
            <p>
              {repair.createdAt
                ? new Date(repair.createdAt).toLocaleDateString()
                : "N/A"}
            </p>
          </div>
        </div>

        <Link
          to={`/receptionist/repairs/edit/${repair.id}`}
          className="btn btn-primary"
        >
          Edit Repair
        </Link>
      </div>
    </div>
  );
};

export default ViewRepair;
