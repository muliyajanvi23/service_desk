import api from "./api";

const userService = {
  // Get All Users
  getUsers: async () => {
    return await api.get("/users");
  },

  // Get Single User
  getUserById: async (id) => {
    return await api.get(`/users/${id}`);
  },

  // Add User
  addUser: async (userData) => {
    return await api.post("/users", userData);
  },

  // Update User
  updateUser: async (id, userData) => {
    return await api.put(`/users/${id}`, userData);
  },

  // Delete User
  deleteUser: async (id) => {
    return await api.delete(`/users/${id}`);
  },
};

export default userService;