import api from "./api";

// Get All Repairs
export const getAllRepairs = async () => {
  const response = await api.get("/repairs");
  return response.data;
};

// Get Repair By ID
export const getRepairById = async (id) => {
  const response = await api.get(`/repairs/${id}`);
  return response.data;
};

// Get Customer Repairs
export const getMyRepairs = async () => {
  const response = await api.get("/repairs/my-repairs");
  return response.data;
};

// Get Technician Repairs
export const getTechnicianRepairs = async () => {
  const response = await api.get("/repairs/technician");
  return response.data;
};

// Create Repair
export const createRepair = async (data) => {
  const response = await api.post("/repairs", data);
  return response.data;
};

// Update Repair
export const updateRepair = async (id, data) => {
  const response = await api.put(`/repairs/${id}`, data);
  return response.data;
};

// Update Repair Status
export const updateRepairStatus = async (id, status) => {
  const response = await api.patch(`/repairs/${id}/status`, {
    status
  });

  return response.data;
};

// Assign Technician
export const assignTechnician = async (id, technicianId) => {
  const response = await api.patch(`/repairs/${id}/assign`, {
    technicianId
  });

  return response.data;
};

// Delete Repair
export const deleteRepair = async (id) => {
  const response = await api.delete(`/repairs/${id}`);
  return response.data;
};