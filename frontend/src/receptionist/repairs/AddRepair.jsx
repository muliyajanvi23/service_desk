
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const AddRepair = () => {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [mobiles, setMobiles] = useState([]);
  const [technicians, setTechnicians] = useState([]);

  const [repair, setRepair] = useState({
    customerId: "",
    customerName: "",
    mobileId: "",
    mobileBrand: "",
    mobileModel: "",
    technicianId: "",
    technicianName: "",
    problem: "",
    status: "Pending",
    repairCost: "",
    notes: ""
  });

  useEffect(() => {
    setCustomers(JSON.parse(localStorage.getItem("customers")) || []);
    setMobiles(JSON.parse(localStorage.getItem("mobiles")) || []);
    setTechnicians(JSON.parse(localStorage.getItem("technicians")) || []);
  }, []);

  const customerMobiles = mobiles.filter(
    (mobile) => String(mobile.customerId) === String(repair.customerId)
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "customerId") {
      const customer = customers.find(
        (item) => String(item.id) === String(value)
      );

      setRepair({
        ...repair,
        customerId: value,
        customerName: customer?.name || "",
        mobileId: "",
        mobileBrand: "",
        mobileModel: ""
      });
    } else if (name === "mobileId") {
      const mobile = mobiles.find(
        (item) => String(item.id) === String(value)
      );

      setRepair({
        ...repair,
        mobileId: value,
        mobileBrand: mobile?.brand || "",
        mobileModel: mobile?.model || ""
      });
    } else if (name === "technicianId") {
      const technician = technicians.find(
        (item) => String(item.id) === String(value)
      );

      setRepair({
        ...repair,
        technicianId: value,
        technicianName: technician?.name || "",
        status: value ? "Assigned" : "Pending"
      });
    } else {
      setRepair({
        ...repair,
        [name]: value
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const repairs = JSON.parse(localStorage.getItem("repairs")) || [];

    const newRepair = {
      id: Date.now(),
      ...repair,
      repairCost: Number(repair.repairCost) || 0,
      createdAt: new Date().toISOString()
    };

    repairs.push(newRepair);

    localStorage.setItem("repairs", JSON.stringify(repairs));

    alert("Repair created successfully!");
    navigate("/receptionist/repairs");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Create Repair</h2>

        <Link to="/receptionist/repairs" className="btn btn-secondary">
          Back
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="form-card">
        <div className="form-group">
          <label>Select Customer</label>
          <select
            name="customerId"
            value={repair.customerId}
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
          <label>Select Mobile</label>
          <select
            name="mobileId"
            value={repair.mobileId}
            onChange={handleChange}
            required
            disabled={!repair.customerId}
          >
            <option value="">Select Mobile</option>

            {customerMobiles.map((mobile) => (
              <option key={mobile.id} value={mobile.id}>
                {mobile.brand} - {mobile.model}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Assign Technician</label>
          <select
            name="technicianId"
            value={repair.technicianId}
            onChange={handleChange}
          >
            <option value="">Not Assigned</option>

            {technicians.map((technician) => (
              <option key={technician.id} value={technician.id}>
                {technician.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Repair Problem</label>
          <textarea
            name="problem"
            value={repair.problem}
            onChange={handleChange}
            placeholder="Describe mobile problem"
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label>Repair Cost (₹)</label>
          <input
            type="number"
            name="repairCost"
            value={repair.repairCost}
            onChange={handleChange}
            min="0"
          />
        </div>

        <div className="form-group">
          <label>Repair Notes</label>
          <textarea
            name="notes"
            value={repair.notes}
            onChange={handleChange}
            rows="3"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Save Repair
          </button>

          <Link to="/receptionist/repairs" className="btn btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default AddRepair;
