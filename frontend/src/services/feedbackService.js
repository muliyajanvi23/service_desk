import api from "./api";

const feedbackService = {
  // Get All Feedbacks
  getFeedbacks: async () => {
    return await api.get("/feedback");
  },

  // Get Feedback By ID
  getFeedbackById: async (id) => {
    return await api.get(`/feedback/${id}`);
  },

  // Add Feedback
  addFeedback: async (feedbackData) => {
    return await api.post("/feedback", feedbackData);
  },

  // Update Feedback
  updateFeedback: async (id, feedbackData) => {
    return await api.put(`/feedback/${id}`, feedbackData);
  },

  // Delete Feedback
  deleteFeedback: async (id) => {
    return await api.delete(`/feedback/${id}`);
  },
};

export default feedbackService;