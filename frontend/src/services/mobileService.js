import api from "./api";

const mobileService = {
  // Get All Mobiles
  getMobiles: async () => {
    return await api.get("/mobiles");
  },

  // Get Mobile By ID
  getMobileById: async (id) => {
    return await api.get(`/mobiles/${id}`);
  },

  // Add Mobile
  addMobile: async (mobileData) => {
    return await api.post("/mobiles", mobileData);
  },

  // Update Mobile
  updateMobile: async (id, mobileData) => {
    return await api.put(`/mobiles/${id}`, mobileData);
  },

  // Delete Mobile
  deleteMobile: async (id) => {
    return await api.delete(`/mobiles/${id}`);
  },
};

export default mobileService;