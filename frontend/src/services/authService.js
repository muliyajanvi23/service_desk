import api from "./api";

// User Login
export const loginUser = async (userData) => {
  const response = await api.post("/auth/login", userData);
  return response.data;
};

// User Registration
export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);
  return response.data;
};

// Forgot Password
export const forgotPassword = async (email) => {
  const response = await api.post("/auth/forgot-password", {
    email
  });

  return response.data;
};

// Reset Password
export const resetPassword = async (data) => {
  const response = await api.post("/auth/reset-password", data);
  return response.data;
};

// Get Logged In User
export const getMyProfile = async () => {
  const response = await api.get("/auth/profile");
  return response.data;
};