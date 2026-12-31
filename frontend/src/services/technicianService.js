import api from "./api";

// Get All Technicians
export const getAllTechnicians = async () => {
  const response = await api.get("/technicians");
  return response.data;
};

// Get Technician By ID
export const getTechnicianById = async (id) => {
  const response = await api.get(`/technicians/${id}`);
  return response.data;
};

// Add Technician
export const createTechnician = async (data) => {
  const response = await api.post("/technicians", data);
  return response.data;
};

// Update Technician
export const updateTechnician = async (id, data) => {
  const response = await api.put(`/technicians/${id}`, data);
  return response.data;
};

// Delete Technician
export const deleteTechnician = async (id) => {
  const response = await api.delete(`/technicians/${id}`);
  return response.data;
};