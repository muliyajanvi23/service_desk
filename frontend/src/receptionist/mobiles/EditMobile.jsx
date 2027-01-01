
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const EditMobile = () => {
  const { id } = useParams();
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
    const allCustomers =
      JSON.parse(localStorage.getItem("customers")) || [];

    const allMobiles =
      JSON.parse(localStorage.getItem("mobiles")) || [];

    setCustomers(allCustomers);

    const selected = allMobiles.find(
      (item) => String(item.id) === String(id)
    );

    if (selected) {
      setMobile({
        customerId: selected.customerId || "",
        customerName: selected.customerName || "",
        brand: selected.brand || "",
        model: selected.model || "",
        imei: selected.imei || ""
      });
    }
  }, [id]);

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

    const updated = mobiles.map((item) =>
      String(item.id) === String(id)
        ? { ...item, ...mobile, updatedAt: new Date().toISOString() }
        : item
    );

    localStorage.setItem("mobiles", JSON.stringify(updated));

    alert("Mobile updated successfully!");
    navigate("/receptionist/mobiles");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Edit Mobile</h2>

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
                {customer.name}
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
            pattern="[0-9]{15}"
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Update Mobile
          </button>

          <Link to="/receptionist/mobiles" className="btn btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default EditMobile;
