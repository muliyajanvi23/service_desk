
import React from "react";

function ConfirmDelete({
  isOpen,
  onCancel,
  onConfirm,
  itemName = "this record"
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">

      <div className="confirm-modal">

        <h3>Confirm Delete</h3>

        <p>
          Are you sure you want to delete {itemName}?
        </p>

        <div className="modal-actions">

          <button
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            className="delete-btn"
            onClick={onConfirm}
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}

export default ConfirmDelete;
