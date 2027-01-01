
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const EditCustomer = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    email: "",
    address: ""
  });

  useEffect(() => {
    const customers =
      JSON.parse(localStorage.getItem("customers")) || [];

    const selected = customers.find(
      (item) => String(item.id) === String(id)
    );

    if (selected) {
      setCustomer({
        name: selected.name || "",
        phone: selected.phone || "",
        email: selected.email || "",
        address: selected.address || ""
      });
    }
  }, [id]);

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const customers =
      JSON.parse(localStorage.getItem("customers")) || [];

    const updatedCustomers = customers.map((item) =>
      String(item.id) === String(id)
        ? { ...item, ...customer, updatedAt: new Date().toISOString() }
        : item
    );

    localStorage.setItem(
      "customers",
      JSON.stringify(updatedCustomers)
    );

    alert("Customer updated successfully!");
    navigate("/receptionist/customers");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Edit Customer</h2>

        <Link to="/receptionist/customers" className="btn btn-secondary">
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
          />
        </div>

        <div className="form-group">
          <label>Address</label>
          <textarea
            name="address"
            value={customer.address}
            onChange={handleChange}
            rows="3"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Update Customer
          </button>

          <Link to="/receptionist/customers" className="btn btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default EditCustomer;
