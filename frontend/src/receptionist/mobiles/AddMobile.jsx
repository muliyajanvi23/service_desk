
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const AddMobile = () => {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);

  const [mobile, setMobile] = useState({
    customerId: "",
    customerName: "",
    brand: "",
    model: "",
    imei: ""
  });

  useEffect(() => {
    setCustomers(JSON.parse(localStorage.getItem("customers")) || []);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "customerId") {
      const selectedCustomer = customers.find(
        (item) => String(item.id) === String(value)
      );

      setMobile({
        ...mobile,
        customerId: value,
        customerName: selectedCustomer?.name || ""
      });
    } else {
      setMobile({
        ...mobile,
        [name]: value
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mobiles = JSON.parse(localStorage.getItem("mobiles")) || [];

    mobiles.push({
      id: Date.now(),
      ...mobile,
      createdAt: new Date().toISOString()
    });

    localStorage.setItem("mobiles", JSON.stringify(mobiles));

    alert("Mobile added successfully!");
    navigate("/receptionist/mobiles");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Add Mobile</h2>

        <Link to="/receptionist/mobiles" className="btn btn-secondary">
          Back
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="form-card">
        <div className="form-group">
          <label>Select Customer</label>
          <select
            name="customerId"
            value={mobile.customerId}
            onChange={handleChange}
            required
          >
            <option value="">Select Customer</option>

            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name} - {customer.phone}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Mobile Brand</label>
          <input
            type="text"
            name="brand"
            value={mobile.brand}
            onChange={handleChange}
            placeholder="Example: Samsung"
            required
          />
        </div>

        <div className="form-group">
          <label>Mobile Model</label>
          <input
            type="text"
            name="model"
            value={mobile.model}
            onChange={handleChange}
            placeholder="Example: Galaxy S24"
            required
          />
        </div>

        <div className="form-group">
          <label>IMEI Number</label>
          <input
            type="text"
            name="imei"
            value={mobile.imei}
            onChange={handleChange}
            placeholder="Enter 15 digit IMEI"
            pattern="[0-9]{15}"
            title="IMEI must contain 15 digits"
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Save Mobile
          </button>

          <Link to="/receptionist/mobiles" className="btn btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default AddMobile;
