import api from "./api";

// Get All Feedback
export const getAllFeedback = async () => {
  const response = await api.get("/feedback");
  return response.data;
};

// Get Feedback By ID
export const getFeedbackById = async (id) => {
  const response = await api.get(`/feedback/${id}`);
  return response.data;
};

// Get My Feedback
export const getMyFeedback = async () => {
  const response = await api.get("/feedback/my-feedback");
  return response.data;
};

// Add Feedback
export const createFeedback = async (data) => {
  const response = await api.post("/feedback", data);
  return response.data;
};

// Update Feedback
export const updateFeedback = async (id, data) => {
  const response = await api.put(`/feedback/${id}`, data);
  return response.data;
};

// Delete Feedback
export const deleteFeedback = async (id) => {
  const response = await api.delete(`/feedback/${id}`);
  return response.data;
};