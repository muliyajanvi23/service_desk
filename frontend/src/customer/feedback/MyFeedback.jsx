import React, { useEffect, useState } from "react";

const MyFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    setUser(loggedUser);

    const savedFeedbacks = JSON.parse(
      localStorage.getItem("feedbacks")
    ) || [];

    const userId = loggedUser?.id || loggedUser?._id;

    const myFeedbacks = savedFeedbacks.filter(
      (feedback) =>
        feedback.customerId === userId ||
        feedback.customerEmail === loggedUser?.email
    );

    setFeedbacks(myFeedbacks);
  }, []);

  const deleteFeedback = (id) => {
    if (!window.confirm("Are you sure you want to delete this feedback?")) {
      return;
    }

    const allFeedbacks = JSON.parse(
      localStorage.getItem("feedbacks")
    ) || [];

    const updatedFeedbacks = allFeedbacks.filter(
      (feedback) => feedback.id !== id
    );

    localStorage.setItem("feedbacks", JSON.stringify(updatedFeedbacks));
    setFeedbacks(updatedFeedbacks.filter(
      (feedback) =>
        feedback.customerId === (user?.id || user?._id) ||
        feedback.customerEmail === user?.email
    ));
  };

  return (
    <div className="container">
      <h2>My Feedback</h2>

      {feedbacks.length === 0 ? (
        <p>No feedback found.</p>
      ) : (
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Repair ID</th>
                <th>Rating</th>
                <th>Message</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {feedbacks.map((feedback, index) => (
                <tr key={feedback.id || index}>
                  <td>{index + 1}</td>
                  <td>{feedback.repairId || "-"}</td>
                  <td>{"⭐".repeat(Number(feedback.rating) || 0)}</td>
                  <td>{feedback.message}</td>
                  <td>
                    {feedback.createdAt
                      ? new Date(feedback.createdAt).toLocaleDateString()
                      : "-"}
                  </td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteFeedback(feedback.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyFeedback;