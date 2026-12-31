
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaEye
} from "react-icons/fa";

function SparePartList() {
  const navigate = useNavigate();

  const [spareParts, setSpareParts] = useState([]);
  const [search, setSearch] = useState("");

  // Load Spare Parts
  useEffect(() => {
    const savedParts = JSON.parse(
      localStorage.getItem("spareParts") || "[]"
    );

    setSpareParts(savedParts);
  }, []);

  // Delete Spare Part
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this spare part?"
    );

    if (confirmDelete) {
      const updatedParts = spareParts.filter(
        (item) => String(item.id) !== String(id)
      );

      setSpareParts(updatedParts);

      localStorage.setItem(
        "spareParts",
        JSON.stringify(updatedParts)
      );

      alert("Spare part deleted successfully!");
    }
  };

  // Search Spare Part
  const filteredParts = spareParts.filter((item) => {
    const searchText = search.toLowerCase();

    return (
      item.partName?.toLowerCase().includes(searchText) ||
      item.brand?.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="container">

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
          flexWrap: "wrap",
          gap: "10px"
        }}
      >
        <h2 className="page-title">Spare Parts Management</h2>

        <button
          className="primary-btn"
          onClick={() => navigate("/admin/spareparts/add")}
        >
          <FaPlus /> Add Spare Part
        </button>
      </div>

      {/* Search Box */}
      <div className="card" style={{ marginBottom: "20px" }}>
        <div className="form-group">
          <label>Search Spare Part</label>

          <div style={{ position: "relative" }}>
            <FaSearch
              style={{
                position: "absolute",
                left: "12px",
                top: "13px",
                color: "#777"
              }}
            />

            <input
              type="text"
              placeholder="Search by part name or brand..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: "38px" }}
            />
          </div>
        </div>
      </div>

      {/* Spare Parts Table */}
      <div className="card">
        <div className="table-container">

          <table>
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Part Name</th>
                <th>Brand</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredParts.length > 0 ? (
                filteredParts.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.partName}</td>
                    <td>{item.brand}</td>
                    <td>{item.quantity}</td>
                    <td>₹{item.price}</td>
                    <td>
                      {item.description || "-"}
                    </td>

                    <td>
                      <button
                        className="view-btn"
                        onClick={() =>
                          navigate(
                            `/admin/spareparts/view/${item.id}`
                          )
                        }
                        title="View"
                      >
                        <FaEye />
                      </button>

                      <button
                        className="edit-btn"
                        onClick={() =>
                          navigate(
                            `/admin/spareparts/edit/${item.id}`
                          )
                        }
                        title="Edit"
                      >
                        <FaEdit />
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(item.id)}
                        title="Delete"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    style={{
                      textAlign: "center",
                      padding: "25px"
                    }}
                  >
                    No Spare Parts Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>

        </div>
      </div>

    </div>
  );
}

export default SparePartList;
