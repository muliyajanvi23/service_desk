
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSave, FaArrowLeft } from "react-icons/fa";

function AddSparePart() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    partName: "",
    brand: "",
    quantity: "",
    price: "",
    description: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.partName ||
      !formData.brand ||
      !formData.quantity ||
      !formData.price
    ) {
      setError("Please fill all required fields.");
      return;
    }

    const spareParts = JSON.parse(
      localStorage.getItem("spareParts") || "[]"
    );

    const newSparePart = {
      id: Date.now(),
      ...formData,
      quantity: Number(formData.quantity),
      price: Number(formData.price)
    };

    spareParts.push(newSparePart);

    localStorage.setItem(
      "spareParts",
      JSON.stringify(spareParts)
    );

    alert("Spare part added successfully!");

    navigate("/admin/spareparts");
  };

  return (
    <div className="container">
      <h2 className="page-title">Add Spare Part</h2>

      <div className="card">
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
              placeholder="Enter quantity"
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
              placeholder="Enter price"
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

          {error && (
            <p style={{ color: "red", marginBottom: "15px" }}>
              {error}
            </p>
          )}

          <button type="submit" className="primary-btn">
            <FaSave /> Save Spare Part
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

export default AddSparePart;
