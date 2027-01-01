import api from "./api";

const invoiceService = {
  // Get All Invoices
  getInvoices: async () => {
    return await api.get("/invoices");
  },

  // Get Invoice By ID
  getInvoiceById: async (id) => {
    return await api.get(`/invoices/${id}`);
  },

  // Create Invoice
  createInvoice: async (invoiceData) => {
    return await api.post("/invoices", invoiceData);
  },

  // Update Invoice
  updateInvoice: async (id, invoiceData) => {
    return await api.put(`/invoices/${id}`, invoiceData);
  },

  // Delete Invoice
  deleteInvoice: async (id) => {
    return await api.delete(`/invoices/${id}`);
  },
};

export default invoiceService;