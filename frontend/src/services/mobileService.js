import api from "./api";

// Get All Mobiles
export const getAllMobiles = async () => {
  const response = await api.get("/mobiles");
  return response.data;
};

// Get Mobile By ID
export const getMobileById = async (id) => {
  const response = await api.get(`/mobiles/${id}`);
  return response.data;
};

// Get Customer Mobiles
export const getMyMobiles = async () => {
  const response = await api.get("/mobiles/my-mobiles");
  return response.data;
};

// Add Mobile
export const createMobile = async (data) => {
  const response = await api.post("/mobiles", data);
  return response.data;
};

// Update Mobile
export const updateMobile = async (id, data) => {
  const response = await api.put(`/mobiles/${id}`, data);
  return response.data;
};

// Delete Mobile
export const deleteMobile = async (id) => {
  const response = await api.delete(`/mobiles/${id}`);
  return response.data;
};