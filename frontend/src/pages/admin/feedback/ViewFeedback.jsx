
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ViewFeedback() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const feedbacks =
      JSON.parse(localStorage.getItem("feedbacks")) || [];

    const found = feedbacks.find(
      (item) => String(item.id) === String(id)
    );

    setFeedback(found || null);
  }, [id]);

  if (!feedback) {
    return (
      <div className="page-container">
        <h2>Feedback not found</h2>
        <button onClick={() => navigate("/admin/feedback")}>
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h2>Feedback Details</h2>

      <div className="feedback-details">
        <p>
          <strong>Customer Name:</strong> {feedback.customerName}
        </p>

        <p>
          <strong>Repair ID:</strong> {feedback.repairId}
        </p>

        <p>
          <strong>Rating:</strong> {feedback.rating} / 5
        </p>

        <p>
          <strong>Comment:</strong> {feedback.comment}
        </p>

        <p>
          <strong>Feedback Date:</strong> {feedback.feedbackDate}
        </p>

        <button onClick={() =>
          navigate(`/admin/feedback/edit/${feedback.id}`)
        }>
          Edit Feedback
        </button>

        <button onClick={() => navigate("/admin/feedback")}>
          Back
        </button>
      </div>
    </div>
  );
}

export default ViewFeedback;
