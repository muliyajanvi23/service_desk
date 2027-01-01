
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const RepairList = () => {
  const [repairs, setRepairs] = useState([]);

  useEffect(() => {
    setRepairs(JSON.parse(localStorage.getItem("repairs")) || []);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this repair?")) {
      const updated = repairs.filter(
        (repair) => String(repair.id) !== String(id)
      );

      localStorage.setItem("repairs", JSON.stringify(updated));
      setRepairs(updated);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2>Repair Management</h2>
          <p>View and manage customer repair requests</p>
        </div>

        <Link to="/receptionist/repairs/add" className="btn btn-primary">
          Add Repair
        </Link>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>No.</th>
              <th>Customer</th>
              <th>Mobile</th>
              <th>Problem</th>
              <th>Technician</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {repairs.length > 0 ? (
              repairs.map((repair, index) => (
                <tr key={repair.id || index}>
                  <td>{index + 1}</td>
                  <td>{repair.customerName || "N/A"}</td>
                  <td>
                    {repair.mobileBrand || ""}{" "}
                    {repair.mobileModel || ""}
                  </td>
                  <td>{repair.problem}</td>
                  <td>{repair.technicianName || "Not Assigned"}</td>
                  <td>
                    <span className="status-badge">
                      {repair.status || "Pending"}
                    </span>
                  </td>
                  <td>
                    <Link
                      to={`/receptionist/repairs/view/${repair.id}`}
                      className="btn btn-sm btn-info"
                    >
                      View
                    </Link>

                    <Link
                      to={`/receptionist/repairs/edit/${repair.id}`}
                      className="btn btn-sm btn-warning"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(repair.id)}
                      className="btn btn-sm btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center">
                  No repairs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RepairList;
