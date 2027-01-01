
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createCustomer } from "../../services/customerService";

const AddCustomer = () => {
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    email: "",
    address: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await createCustomer(customer);

      alert("Customer added successfully!");

      navigate("/receptionist/customers");

    } catch (error) {
      console.error("Add Customer Error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to add customer!"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">

      <div className="page-header">
        <h2>Add Customer</h2>

        <Link
          to="/receptionist/customers"
          className="btn btn-secondary"
        >
          Back
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="form-card">

        <div className="form-group">
          <label>Customer Name</label>
          <input
            type="text"
            name="name"
            value={customer.name}
            onChange={handleChange}
            placeholder="Enter customer name"
            required
          />
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={customer.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            pattern="[0-9]{10}"
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={customer.email}
            onChange={handleChange}
            placeholder="Enter email"
          />
        </div>

        <div className="form-group">
          <label>Address</label>
          <textarea
            name="address"
            value={customer.address}
            onChange={handleChange}
            placeholder="Enter customer address"
            rows="3"
          />
        </div>

        <div className="form-actions">

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Customer"}
          </button>

          <Link
            to="/receptionist/customers"
            className="btn btn-secondary"
          >
            Cancel
          </Link>

        </div>

      </form>
    </div>
  );
};

export default AddCustomer;
