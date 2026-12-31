import api from "./api";

// Get All Invoices
export const getAllInvoices = async () => {
  const response = await api.get("/invoices");
  return response.data;
};

// Get Invoice By ID
export const getInvoiceById = async (id) => {
  const response = await api.get(`/invoices/${id}`);
  return response.data;
};

// Get My Invoices
export const getMyInvoices = async () => {
  const response = await api.get("/invoices/my-invoices");
  return response.data;
};

// Create Invoice
export const createInvoice = async (data) => {
  const response = await api.post("/invoices", data);
  return response.data;
};

// Update Invoice
export const updateInvoice = async (id, data) => {
  const response = await api.put(`/invoices/${id}`, data);
  return response.data;
};

// Delete Invoice
export const deleteInvoice = async (id) => {
  const response = await api.delete(`/invoices/${id}`);
  return response.data;
};