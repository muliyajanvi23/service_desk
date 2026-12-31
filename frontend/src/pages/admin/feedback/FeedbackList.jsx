
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPlus,
  FaEye,
  FaEdit,
  FaTrash,
  FaSearch
} from "react-icons/fa";

function FeedbackList() {
  const navigate = useNavigate();

  const [feedbacks, setFeedbacks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("feedbacks")) || [];
    setFeedbacks(saved);
  }, []);

  const deleteFeedback = (id) => {
    if (window.confirm("Are you sure you want to delete this feedback?")) {
      const updated = feedbacks.filter((item) => item.id !== id);
      setFeedbacks(updated);
      localStorage.setItem("feedbacks", JSON.stringify(updated));
    }
  };

  const filteredFeedbacks = feedbacks.filter((item) =>
    `${item.customerName} ${item.repairId} ${item.comment}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="page-container">
      <h2>Feedback Management</h2>

      <div className="page-actions">
        <div>
          <FaSearch />
          <input
            type="text"
            placeholder="Search feedback..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button onClick={() => navigate("/admin/feedback/add")}>
          <FaPlus /> Add Feedback
        </button>
      </div>

      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Repair ID</th>
              <th>Rating</th>
              <th>Comment</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredFeedbacks.length > 0 ? (
              filteredFeedbacks.map((item) => (
                <tr key={item.id}>
                  <td>{item.customerName}</td>
                  <td>{item.repairId}</td>
                  <td>{item.rating} / 5</td>
                  <td>{item.comment}</td>
                  <td>{item.feedbackDate}</td>
                  <td>
                    <button onClick={() =>
                      navigate(`/admin/feedback/view/${item.id}`)
                    }>
                      <FaEye />
                    </button>

                    <button onClick={() =>
                      navigate(`/admin/feedback/edit/${item.id}`)
                    }>
                      <FaEdit />
                    </button>

                    <button onClick={() => deleteFeedback(item.id)}>
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No feedback found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FeedbackList;
