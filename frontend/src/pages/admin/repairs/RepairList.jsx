
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaPlus,
  FaSearch,
  FaEye,
  FaEdit,
  FaTrash,
  FaUserCog
} from "react-icons/fa";

function RepairList() {
  const navigate = useNavigate();

  const [repairs, setRepairs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("repairs") || "[]"
    );

    setRepairs(data);
  }, []);

  // Delete Repair
  const handleDelete = (id) => {
    if (window.confirm("Delete this repair?")) {
      const updated = repairs.filter(
        (item) => String(item.id) !== String(id)
      );

      setRepairs(updated);

      localStorage.setItem(
        "repairs",
        JSON.stringify(updated)
      );
    }
  };

  // Search Repair
  const filtered = repairs.filter((item) =>
    [
      item.customerName,
      item.mobileBrand,
      item.mobileModel,
      item.problem,
      item.status,
      item.technicianName
    ].some((value) =>
      String(value || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  );

  return (
    <div className="container">

      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "10px"
        }}
      >
        <h2 className="page-title">
          Repair Management
        </h2>

        <button
          className="primary-btn"
          onClick={() =>
            navigate("/admin/repairs/add")
          }
        >
          <FaPlus /> Add Repair
        </button>
      </div>

      {/* Search */}
      <div
        className="card"
        style={{ marginBottom: "20px" }}
      >
        <label>Search Repair</label>

        <div
          style={{
            position: "relative",
            marginTop: "8px"
          }}
        >
          <FaSearch
            style={{
              position: "absolute",
              left: "12px",
              top: "13px"
            }}
          />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search customer, mobile, problem..."
            style={{
              width: "100%",
              padding: "11px 11px 11px 38px",
              border: "1px solid #ddd",
              borderRadius: "6px"
            }}
          />
        </div>
      </div>

      {/* Repair Table */}
      <div className="card">
        <div className="table-container">

          <table>
            <thead>
              <tr>
                <th>No.</th>
                <th>Customer</th>
                <th>Mobile</th>
                <th>Problem</th>
                <th>Technician</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filtered.length > 0 ? (
                filtered.map((item, index) => (
                  <tr key={item.id}>

                    <td>{index + 1}</td>

                    <td>
                      {item.customerName || "-"}
                    </td>

                    <td>
                      {item.mobileBrand}{" "}
                      {item.mobileModel}
                    </td>

                    <td>{item.problem}</td>

                    <td>
                      {item.technicianName || "Not Assigned"}
                    </td>

                    <td>
                      {item.status || "Pending"}
                    </td>

                    <td>
                      {item.repairDate || "-"}
                    </td>

                    <td>
                      {/* View */}
                      <button
                        className="view-btn"
                        title="View Repair"
                        onClick={() =>
                          navigate(
                            `/admin/repairs/view/${item.id}`
                          )
                        }
                      >
                        <FaEye />
                      </button>

                      {/* Edit */}
                      <button
                        className="edit-btn"
                        title="Edit Repair"
                        onClick={() =>
                          navigate(
                            `/admin/repairs/edit/${item.id}`
                          )
                        }
                      >
                        <FaEdit />
                      </button>

                      {/* Assign Technician */}
                      <button
                        className="primary-btn"
                        title="Assign Technician"
                        style={{
                          padding: "7px 10px",
                          margin: "3px"
                        }}
                        onClick={() =>
                          navigate(
                            `/admin/repairs/assign/${item.id}`
                          )
                        }
                      >
                        <FaUserCog />
                      </button>

                      {/* Delete */}
                      <button
                        className="delete-btn"
                        title="Delete Repair"
                        onClick={() =>
                          handleDelete(item.id)
                        }
                      >
                        <FaTrash />
                      </button>

                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="8"
                    style={{
                      textAlign: "center",
                      padding: "20px"
                    }}
                  >
                    No Repairs Found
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

export default RepairList;
