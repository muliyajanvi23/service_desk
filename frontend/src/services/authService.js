import api from "./api";

const authService = {
  // User Registration
  register: async (userData) => {
    return await api.post("/auth/register", userData);
  },

  // User Login
  login: async (loginData) => {
    const response = await api.post("/auth/login", loginData);

    if (response.token) {
      localStorage.setItem("token", response.token);
    }

    if (response.user) {
      localStorage.setItem("user", JSON.stringify(response.user));
    }

    return response;
  },

  // Get Logged In User Profile
  getProfile: async () => {
    return await api.get("/auth/profile");
  },

  // Logout
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },
};

export default authService;