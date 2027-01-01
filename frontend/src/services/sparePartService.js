import api from "./api";

const sparePartService = {
  // Get All Spare Parts
  getSpareParts: async () => {
    return await api.get("/spareparts");
  },

  // Get Spare Part By ID
  getSparePartById: async (id) => {
    return await api.get(`/spareparts/${id}`);
  },

  // Add Spare Part
  addSparePart: async (partData) => {
    return await api.post("/spareparts", partData);
  },

  // Update Spare Part
  updateSparePart: async (id, partData) => {
    return await api.put(`/spareparts/${id}`, partData);
  },

  // Delete Spare Part
  deleteSparePart: async (id) => {
    return await api.delete(`/spareparts/${id}`);
  },
};

export default sparePartService;