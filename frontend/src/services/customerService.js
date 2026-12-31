import api from "./api";

// Get All Customers
export const getAllCustomers = async () => {
  const response = await api.get("/customers");
  return response.data;
};

// Get Customer By ID
export const getCustomerById = async (id) => {
  const response = await api.get(`/customers/${id}`);
  return response.data;
};

// Add Customer
export const createCustomer = async (data) => {
  const response = await api.post("/customers", data);
  return response.data;
};

// Update Customer
export const updateCustomer = async (id, data) => {
  const response = await api.put(`/customers/${id}`, data);
  return response.data;
};

// Delete Customer
export const deleteCustomer = async (id) => {
  const response = await api.delete(`/customers/${id}`);
  return response.data;
};