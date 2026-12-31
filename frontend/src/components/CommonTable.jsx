
import React from "react";

function CommonTable({ columns = [], data = [], onEdit, onDelete }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={index}>{column.label}</th>
            ))}
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((row, index) => (
              <tr key={row._id || index}>
                {columns.map((column, colIndex) => (
                  <td key={colIndex}>
                    {row[column.key]}
                  </td>
                ))}

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => onEdit?.(row)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => onDelete?.(row)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length + 1}>
                No Data Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default CommonTable;
