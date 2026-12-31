import api from "./api";

// Get All Payments
export const getAllPayments = async () => {
  const response = await api.get("/payments");
  return response.data;
};

// Get Payment By ID
export const getPaymentById = async (id) => {
  const response = await api.get(`/payments/${id}`);
  return response.data;
};

// Get My Payments
export const getMyPayments = async () => {
  const response = await api.get("/payments/my-payments");
  return response.data;
};

// Create Payment
export const createPayment = async (data) => {
  const response = await api.post("/payments", data);
  return response.data;
};

// Update Payment
export const updatePayment = async (id, data) => {
  const response = await api.put(`/payments/${id}`, data);
  return response.data;
};

// Delete Payment
export const deletePayment = async (id) => {
  const response = await api.delete(`/payments/${id}`);
  return response.data;
};