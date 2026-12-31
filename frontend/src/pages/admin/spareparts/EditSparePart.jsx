
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaSave, FaArrowLeft } from "react-icons/fa";

function EditSparePart() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    partName: "",
    brand: "",
    quantity: "",
    price: "",
    description: ""
  });

  const [error, setError] = useState("");

  useEffect(() => {
    const spareParts = JSON.parse(
      localStorage.getItem("spareParts") || "[]"
    );

    const sparePart = spareParts.find(
      (item) => String(item.id) === String(id)
    );

    if (sparePart) {
      setFormData({
        partName: sparePart.partName || "",
        brand: sparePart.brand || "",
        quantity: sparePart.quantity ?? "",
        price: sparePart.price ?? "",
        description: sparePart.description || ""
      });
    } else {
      setError("Spare part not found.");
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.partName ||
      !formData.brand ||
      formData.quantity === "" ||
      formData.price === ""
    ) {
      setError("Please fill all required fields.");
      return;
    }

    const spareParts = JSON.parse(
      localStorage.getItem("spareParts") || "[]"
    );

    const updatedSpareParts = spareParts.map((item) =>
      String(item.id) === String(id)
        ? {
            ...item,
            ...formData,
            quantity: Number(formData.quantity),
            price: Number(formData.price)
          }
        : item
    );

    localStorage.setItem(
      "spareParts",
      JSON.stringify(updatedSpareParts)
    );

    alert("Spare part updated successfully!");

    navigate("/admin/spareparts");
  };

  return (
    <div className="container">
      <h2 className="page-title">Edit Spare Part</h2>

      <div className="card">
        {error && (
          <p style={{ color: "red", marginBottom: "15px" }}>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Part Name *</label>
            <input
              type="text"
              name="partName"
              value={formData.partName}
              onChange={handleChange}
              placeholder="Enter part name"
              required
            />
          </div>

          <div className="form-group">
            <label>Brand *</label>
            <input
              type="text"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              placeholder="Enter brand"
              required
            />
          </div>

          <div className="form-group">
            <label>Quantity *</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label>Price (₹) *</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter description"
              rows="4"
            />
          </div>

          <button type="submit" className="primary-btn">
            <FaSave /> Update Spare Part
          </button>

          <button
            type="button"
            className="cancel-btn"
            onClick={() => navigate("/admin/spareparts")}
            style={{ marginLeft: "10px" }}
          >
            <FaArrowLeft /> Back
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditSparePart;
