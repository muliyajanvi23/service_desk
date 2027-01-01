import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const MyRepairRequests = () => {
  const [repairs, setRepairs] = useState([]);

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const allRepairs = JSON.parse(
      localStorage.getItem("repairs") || "[]"
    );

    const customerRepairs = allRepairs.filter(
      (repair) =>
        String(repair.customerId) === String(user.id)
    );

    setRepairs(customerRepairs);
  }, []);

  return (
    <div className="page-container">
      <h2>My Repair Requests</h2>

      <Link to="/customer/repairs/new">
        <button>New Repair Request</button>
      </Link>

      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Mobile</th>
            <th>Problem</th>
            <th>Status</th>
            <th>Repair Cost</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {repairs.length === 0 ? (
            <tr>
              <td colSpan="6">No repair requests found.</td>
            </tr>
          ) : (
            repairs.map((repair, index) => (
              <tr key={repair.id}>
                <td>{index + 1}</td>

                <td>
                  {repair.mobileBrand} {repair.mobileModel}
                </td>

                <td>{repair.problem}</td>

                <td>{repair.status}</td>

                <td>₹{repair.repairCost || 0}</td>

                <td>
                  <Link
                    to={`/customer/repairs/track/${repair.id}`}
                  >
                    Track
                  </Link>{" "}
                  <Link
                    to={`/customer/repairs/history/${repair.id}`}
                  >
                    History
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

export default MyRepairRequests;