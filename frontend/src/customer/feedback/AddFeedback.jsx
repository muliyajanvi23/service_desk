import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AddFeedback = () => {
  const navigate = useNavigate();

  const [repairs, setRepairs] = useState([]);

  const [formData, setFormData] = useState({
    repairId: "",
    rating: "5",
    message: "",
  });

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const allRepairs = JSON.parse(
      localStorage.getItem("repairs") || "[]"
    );

    const customerRepairs = allRepairs.filter(
      (repair) =>
        String(repair.customerId) === String(user.id) ||
        String(repair.customerId) === String(user._id)
    );

    setRepairs(customerRepairs);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const feedbacks = JSON.parse(
      localStorage.getItem("feedbacks") || "[]"
    );

    const selectedRepair = repairs.find(
      (repair) => String(repair.id) === String(formData.repairId)
    );

    if (!selectedRepair) {
      alert("Please select a valid repair.");
      return;
    }

    const newFeedback = {
      id: Date.now().toString(),
      customerId: user.id || user._id,
      customerName: user.name,
      customerEmail: user.email,
      repairId: selectedRepair.id,
      rating: Number(formData.rating),
      message: formData.message,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "feedbacks",
      JSON.stringify([...feedbacks, newFeedback])
    );

    alert("Feedback submitted successfully!");

    navigate("/customer/feedback");
  };

  return (
    <div className="page-container">
      <h2>Add Feedback</h2>

      {repairs.length === 0 ? (
        <p>No repair records available for feedback.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Repair</label>

            <select
              name="repairId"
              value={formData.repairId}
              onChange={handleChange}
              required
            >
              <option value="">Select Repair</option>

              {repairs.map((repair) => (
                <option key={repair.id} value={repair.id}>
                  {repair.mobileBrand} {repair.mobileModel} -
                  {repair.problem}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Rating</label>

            <select
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              required
            >
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Very Good</option>
              <option value="3">3 - Good</option>
              <option value="2">2 - Average</option>
              <option value="1">1 - Poor</option>
            </select>
          </div>

          <div className="form-group">
            <label>Your Feedback</label>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your experience..."
              rows="5"
              required
            />
          </div>

          <button type="submit">
            Submit Feedback
          </button>

          <button
            type="button"
            onClick={() => navigate("/customer/feedback")}
          >
            Cancel
          </button>
        </form>
      )}
    </div>
  );
};

export default AddFeedback;