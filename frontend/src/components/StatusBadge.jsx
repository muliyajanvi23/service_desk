
import React from "react";

function StatusBadge({ status }) {

  const statusClass = {
    Pending: "status-pending",
    "In Progress": "status-progress",
    Completed: "status-completed",
    Cancelled: "status-cancelled",
    Paid: "status-paid",
    Unpaid: "status-unpaid"
  };

  return (
    <span className={`status-badge ${statusClass[status] || ""}`}>
      {status}
    </span>
  );
}

export default StatusBadge;
