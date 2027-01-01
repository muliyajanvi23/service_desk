import api from "./api";

const reportService = {
  // Get Dashboard Summary
  getDashboardSummary: async () => {
    return await api.get("/admin/dashboard");
  },

  // Get Daily Report
  getDailyReport: async (date) => {
    return await api.get(`/reports/daily?date=${date}`);
  },

  // Get Monthly Report
  getMonthlyReport: async (month, year) => {
    return await api.get(
      `/reports/monthly?month=${month}&year=${year}`
    );
  },

  // Get Yearly Report
  getYearlyReport: async (year) => {
    return await api.get(`/reports/yearly?year=${year}`);
  },

  // Get Repair Report
  getRepairReport: async () => {
    return await api.get("/reports/repairs");
  },

  // Get Payment Report
  getPaymentReport: async () => {
    return await api.get("/reports/payments");
  },
};

export default reportService;
