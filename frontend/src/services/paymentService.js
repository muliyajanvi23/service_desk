import api from "./api";

const paymentService = {
  // Get All Payments
  getPayments: async () => {
    return await api.get("/payments");
  },

  // Get Payment By ID
  getPaymentById: async (id) => {
    return await api.get(`/payments/${id}`);
  },

  // Add Payment
  addPayment: async (paymentData) => {
    return await api.post("/payments", paymentData);
  },

  // Update Payment
  updatePayment: async (id, paymentData) => {
    return await api.put(`/payments/${id}`, paymentData);
  },

  // Delete Payment
  deletePayment: async (id) => {
    return await api.delete(`/payments/${id}`);
  },
};

export default paymentService;