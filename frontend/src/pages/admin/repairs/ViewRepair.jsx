
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaEdit } from "react-icons/fa";

function ViewRepair() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [repair, setRepair] = useState(null);

  useEffect(() => {
    const repairs = JSON.parse(localStorage.getItem("repairs") || "[]");
    const selected = repairs.find((item) => String(item.id) === String(id));
    setRepair(selected || null);
  }, [id]);

  if (!repair) {
    return (
      <div className="container">
        <h2 className="page-title">Repair Not Found</h2>
        <button className="primary-btn" onClick={() => navigate("/admin/repairs")}>
          <FaArrowLeft /> Back
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="page-title">Repair Details</h2>

      <div className="card">
        <p><strong>Customer Name:</strong> {repair.customerName}</p>
        <p><strong>Mobile Brand:</strong> {repair.mobileBrand}</p>
        <p><strong>Mobile Model:</strong> {repair.mobileModel}</p>
        <p><strong>IMEI Number:</strong> {repair.imei || "-"}</p>
        <p><strong>Problem:</strong> {repair.problem}</p>
        <p><strong>Technician:</strong> {repair.technicianName || "-"}</p>
        <p><strong>Repair Date:</strong> {repair.repairDate || "-"}</p>
        <p><strong>Status:</strong> {repair.status}</p>
        <p><strong>Estimated Cost:</strong> ₹{repair.estimatedCost || 0}</p>
        <p><strong>Description:</strong> {repair.description || "-"}</p>

        <div style={{ marginTop: "20px" }}>
          <button className="primary-btn" onClick={() => navigate(`/admin/repairs/edit/${repair.id}`)}>
            <FaEdit /> Edit Repair
          </button>

          <button className="cancel-btn" style={{ marginLeft: "10px" }} onClick={() => navigate("/admin/repairs")}>
            <FaArrowLeft /> Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default ViewRepair;
