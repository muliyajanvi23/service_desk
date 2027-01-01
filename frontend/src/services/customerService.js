
import api from "./api";

// Get All Customers
export const getCustomers = async () => {
  return await api.get("/customers");
};

// Get Single Customer
export const getCustomerById = async (id) => {
  return await api.get(`/customers/${id}`);
};

// Add Customer
export const createCustomer = async (customerData) => {
  return await api.post("/customers", customerData);
};

// Update Customer
export const updateCustomer = async (id, customerData) => {
  return await api.put(`/customers/${id}`, customerData);
};

// Delete Customer
export const deleteCustomer = async (id) => {
  return await api.delete(`/customers/${id}`);
};

// Default Export
const customerService = {
  getCustomers,
  getCustomerById,
  addCustomer: createCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer
};

export default customerService;
