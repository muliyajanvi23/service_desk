
import React from "react";

const CommonTable = ({
  columns = [],
  data = [],
  actions
}) => {
  return (
    <div className="table-responsive">
      <table className="common-table">
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={index}>{column.label}</th>
            ))}
            {actions && <th>Actions</th>}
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

                {actions && (
                  <td>{actions(row)}</td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length + (actions ? 1 : 0)}>
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CommonTable;
