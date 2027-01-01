import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const MyRepairs = () => {
  const [repairs, setRepairs] = useState([]);

  useEffect(() => {
    loadRepairs();
  }, []);

  const loadRepairs = () => {
    const allRepairs = JSON.parse(
      localStorage.getItem("repairs") || "[]"
    );

    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const assigned = allRepairs.filter(
      (repair) =>
        String(repair.technicianId) === String(user.id)
    );

    setRepairs(assigned);
  };

  return (
    <div className="page-container">
      <h2>My Assigned Repairs</h2>

      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Customer</th>
            <th>Mobile</th>
            <th>Problem</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {repairs.length === 0 ? (
            <tr>
              <td colSpan="6">No repairs assigned to you.</td>
            </tr>
          ) : (
            repairs.map((repair, index) => (
              <tr key={repair.id}>
                <td>{index + 1}</td>
                <td>{repair.customerName}</td>
                <td>
                  {repair.mobileBrand} {repair.mobileModel}
                </td>
                <td>{repair.problem}</td>
                <td>{repair.status}</td>
                <td>
                  <Link
                    to={`/technician/repairs/view/${repair.id}`}
                  >
                    View
                  </Link>{" "}
                  <Link
                    to={`/technician/repairs/update-status/${repair.id}`}
                  >
                    Update Status
                  </Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MyRepairs;