import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const MyMobiles = () => {
  const [mobiles, setMobiles] = useState([]);

  useEffect(() => {
    loadMobiles();
  }, []);

  const loadMobiles = () => {
    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const allMobiles = JSON.parse(
      localStorage.getItem("mobiles") || "[]"
    );

    const customerMobiles = allMobiles.filter(
      (mobile) =>
        String(mobile.customerId) === String(user.id)
    );

    setMobiles(customerMobiles);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this mobile?"
    );

    if (!confirmDelete) return;

    const allMobiles = JSON.parse(
      localStorage.getItem("mobiles") || "[]"
    );

    const updatedMobiles = allMobiles.filter(
      (mobile) => String(mobile.id) !== String(id)
    );

    localStorage.setItem(
      "mobiles",
      JSON.stringify(updatedMobiles)
    );

    setMobiles(
      updatedMobiles.filter((mobile) => {
        const user = JSON.parse(
          localStorage.getItem("user") || "{}"
        );

        return String(mobile.customerId) === String(user.id);
      })
    );

    alert("Mobile deleted successfully!");
  };

  return (
    <div className="page-container">
      <h2>My Mobiles</h2>

      <Link to="/customer/mobiles/add">
        <button>Add New Mobile</button>
      </Link>

      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Brand</th>
            <th>Model</th>
            <th>IMEI Number</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {mobiles.length === 0 ? (
            <tr>
              <td colSpan="5">No mobiles found.</td>
            </tr>
          ) : (
            mobiles.map((mobile, index) => (
              <tr key={mobile.id}>
                <td>{index + 1}</td>
                <td>{mobile.brand}</td>
                <td>{mobile.model}</td>
                <td>{mobile.imei}</td>
                <td>
                  <Link
                    to={`/customer/mobiles/edit/${mobile.id}`}
                  >
                    Edit
                  </Link>{" "}
                  <button
                    onClick={() => handleDelete(mobile.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MyMobiles;