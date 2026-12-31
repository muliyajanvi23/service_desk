import api from "./api";

// Get All Services
export const getAllServices = async () => {
  const response = await api.get("/services");
  return response.data;
};

// Get Service By ID
export const getServiceById = async (id) => {
  const response = await api.get(`/services/${id}`);
  return response.data;
};

// Add Service
export const createService = async (data) => {
  const response = await api.post("/services", data);
  return response.data;
};

// Update Service
export const updateService = async (id, data) => {
  const response = await api.put(`/services/${id}`, data);
  return response.data;
};

// Delete Service
export const deleteService = async (id) => {
  const response = await api.delete(`/services/${id}`);
  return response.data;
};