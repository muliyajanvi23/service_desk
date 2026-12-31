import api from "./api";

// Get All Spare Parts
export const getAllSpareParts = async () => {
  const response = await api.get("/spareparts");
  return response.data;
};

// Get Spare Part By ID
export const getSparePartById = async (id) => {
  const response = await api.get(`/spareparts/${id}`);
  return response.data;
};

// Add Spare Part
export const createSparePart = async (data) => {
  const response = await api.post("/spareparts", data);
  return response.data;
};

// Update Spare Part
export const updateSparePart = async (id, data) => {
  const response = await api.put(`/spareparts/${id}`, data);
  return response.data;
};

// Delete Spare Part
export const deleteSparePart = async (id) => {
  const response = await api.delete(`/spareparts/${id}`);
  return response.data;
};

// Request Spare Part
export const requestSparePart = async (data) => {
  const response = await api.post("/spareparts/request", data);
  return response.data;
};