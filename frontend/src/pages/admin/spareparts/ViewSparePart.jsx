
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaEdit,
  FaBox,
  FaTag,
  FaRupeeSign
} from "react-icons/fa";

function ViewSparePart() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [sparePart, setSparePart] = useState(null);

  useEffect(() => {
    const spareParts = JSON.parse(
      localStorage.getItem("spareParts") || "[]"
    );

    const selectedPart = spareParts.find(
      (item) => String(item.id) === String(id)
    );

    setSparePart(selectedPart || null);
  }, [id]);

  if (!sparePart) {
    return (
      <div className="container">
        <h2 className="page-title">Spare Part Not Found</h2>

        <button
          className="primary-btn"
          onClick={() => navigate("/admin/spareparts")}
        >
          <FaArrowLeft /> Back to Spare Parts
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="page-title">View Spare Part</h2>

      <div className="card">
        <h3 style={{ marginBottom: "20px" }}>
          Spare Part Details
        </h3>

        <div style={{ lineHeight: "2.5" }}>
          <p>
            <FaBox /> <strong>Part Name:</strong>{" "}
            {sparePart.partName}
          </p>

          <p>
            <FaTag /> <strong>Brand:</strong>{" "}
            {sparePart.brand}
          </p>

          <p>
            <strong>Available Quantity:</strong>{" "}
            {sparePart.quantity}
          </p>

          <p>
            <FaRupeeSign /> <strong>Price:</strong> ₹
            {sparePart.price}
          </p>

          <p>
            <strong>Description:</strong>{" "}
            {sparePart.description || "No description available"}
          </p>
        </div>

        <div style={{ marginTop: "20px" }}>
          <button
            className="primary-btn"
            onClick={() =>
              navigate(`/admin/spareparts/edit/${sparePart.id}`)
            }
          >
            <FaEdit /> Edit Spare Part
          </button>

          <button
            className="cancel-btn"
            onClick={() => navigate("/admin/spareparts")}
            style={{ marginLeft: "10px" }}
          >
            <FaArrowLeft /> Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default ViewSparePart;
