import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const SparePartList = () => {
  const [spareParts, setSpareParts] = useState([]);

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("spareParts") || "[]"
    );
    setSpareParts(data);
  }, []);

  return (
    <div className="page-container">
      <h2>Available Spare Parts</h2>

      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Part Name</th>
            <th>Brand</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {spareParts.length === 0 ? (
            <tr>
              <td colSpan="6">No spare parts available.</td>
            </tr>
          ) : (
            spareParts.map((part, index) => (
              <tr key={part.id}>
                <td>{index + 1}</td>
                <td>{part.partName}</td>
                <td>{part.brand || "N/A"}</td>
                <td>₹{part.price || 0}</td>
                <td>{part.quantity || 0}</td>
                <td>
                  <Link
                    to="/technician/spareparts/request"
                  >
                    Request Part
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

export default SparePartList;