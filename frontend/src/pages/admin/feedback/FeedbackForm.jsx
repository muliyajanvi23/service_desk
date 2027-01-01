import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaSave } from "react-icons/fa";

const emptyFeedback = () => ({
  customerName: "",
  repairId: "",
  rating: "5",
  comment: "",
  feedbackDate: new Date().toISOString().slice(0, 10)
});

function FeedbackForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyFeedback);
  const [error, setError] = useState("");
  const isEditing = Boolean(id);

  useEffect(() => {
    if (!id) return;
    const feedbacks = JSON.parse(localStorage.getItem("feedbacks") || "[]");
    const feedback = feedbacks.find((item) => String(item.id) === String(id));
    if (!feedback) {
      setError("This feedback entry could not be found.");
      return;
    }
    setForm({ ...emptyFeedback(), ...feedback, rating: String(feedback.rating || 5) });
  }, [id]);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const feedbacks = JSON.parse(localStorage.getItem("feedbacks") || "[]");
    const entry = { ...form, id: id || Date.now(), rating: Number(form.rating) };
    const updated = isEditing
      ? feedbacks.map((item) => String(item.id) === String(id) ? entry : item)
      : [...feedbacks, entry];
    localStorage.setItem("feedbacks", JSON.stringify(updated));
    navigate("/admin/feedback");
  };

  return (
    <section className="admin-form-page">
      <header className="page-heading">
        <div><p className="admin-form-page__eyebrow">Customer experience</p><h1>{isEditing ? "Edit feedback" : "Add feedback"}</h1></div>
        <button type="button" className="admin-form-page__back" onClick={() => navigate("/admin/feedback")}><FaArrowLeft /> Back to feedback</button>
      </header>
      {error ? <div className="alert alert-danger">{error}</div> : (
        <form className="form-container" onSubmit={handleSubmit}>
          <h2>Feedback details</h2>
          <div className="admin-form-page__grid">
            <div className="form-group"><label htmlFor="customerName">Customer name</label><input id="customerName" name="customerName" value={form.customerName} onChange={handleChange} required /></div>
            <div className="form-group"><label htmlFor="repairId">Repair reference</label><input id="repairId" name="repairId" value={form.repairId} onChange={handleChange} required /></div>
            <div className="form-group"><label htmlFor="rating">Rating</label><select id="rating" name="rating" value={form.rating} onChange={handleChange}>{[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{rating} / 5</option>)}</select></div>
            <div className="form-group"><label htmlFor="feedbackDate">Feedback date</label><input id="feedbackDate" type="date" name="feedbackDate" value={form.feedbackDate} onChange={handleChange} required /></div>
            <div className="form-group admin-form-page__wide"><label htmlFor="comment">Customer comment</label><textarea id="comment" name="comment" value={form.comment} onChange={handleChange} rows="5" required /></div>
          </div>
          <div className="form-actions"><button type="submit"><FaSave /> {isEditing ? "Save changes" : "Save feedback"}</button><button type="button" className="admin-form-page__cancel" onClick={() => navigate("/admin/feedback")}>Cancel</button></div>
        </form>
      )}
    </section>
  );
}

export default FeedbackForm;
