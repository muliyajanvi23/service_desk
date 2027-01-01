
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("customers")) || [];
    setCustomers(data);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      const updated = customers.filter(
        (customer) => String(customer.id) !== String(id)
      );

      localStorage.setItem("customers", JSON.stringify(updated));
      setCustomers(updated);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2>Customer Management</h2>
          <p>Manage customer information</p>
        </div>

        <Link to="/receptionist/customers/add" className="btn btn-primary">
          Add Customer
        </Link>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>No.</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {customers.length > 0 ? (
              customers.map((customer, index) => (
                <tr key={customer.id || index}>
                  <td>{index + 1}</td>
                  <td>{customer.name}</td>
                  <td>{customer.phone}</td>
                  <td>{customer.email || "N/A"}</td>
                  <td>{customer.address || "N/A"}</td>
                  <td>
                    <Link
                      to={`/receptionist/customers/view/${customer.id}`}
                      className="btn btn-sm btn-info"
                    >
                      View
                    </Link>

                    <Link
                      to={`/receptionist/customers/edit/${customer.id}`}
                      className="btn btn-sm btn-warning"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(customer.id)}
                      className="btn btn-sm btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerList;
