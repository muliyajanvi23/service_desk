
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const MobileList = () => {
  const [mobiles, setMobiles] = useState([]);

  useEffect(() => {
    setMobiles(JSON.parse(localStorage.getItem("mobiles")) || []);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Delete this mobile?")) {
      const updated = mobiles.filter(
        (mobile) => String(mobile.id) !== String(id)
      );

      localStorage.setItem("mobiles", JSON.stringify(updated));
      setMobiles(updated);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2>Mobile Management</h2>
          <p>Manage customer mobile devices</p>
        </div>

        <Link to="/receptionist/mobiles/add" className="btn btn-primary">
          Add Mobile
        </Link>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>No.</th>
              <th>Customer</th>
              <th>Brand</th>
              <th>Model</th>
              <th>IMEI</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {mobiles.length > 0 ? (
              mobiles.map((mobile, index) => (
                <tr key={mobile.id || index}>
                  <td>{index + 1}</td>
                  <td>{mobile.customerName || "N/A"}</td>
                  <td>{mobile.brand}</td>
                  <td>{mobile.model}</td>
                  <td>{mobile.imei || "N/A"}</td>
                  <td>
                    <Link
                      to={`/receptionist/mobiles/view/${mobile.id}`}
                      className="btn btn-sm btn-info"
                    >
                      View
                    </Link>

                    <Link
                      to={`/receptionist/mobiles/edit/${mobile.id}`}
                      className="btn btn-sm btn-warning"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(mobile.id)}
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
                  No mobiles found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MobileList;
