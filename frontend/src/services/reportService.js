import api from "./api";

// Daily Report
export const getDailyReport = async () => {
  const response = await api.get("/reports/daily");
  return response.data;
};

// Monthly Report
export const getMonthlyReport = async () => {
  const response = await api.get("/reports/monthly");
  return response.data;
};

// Yearly Report
export const getYearlyReport = async () => {
  const response = await api.get("/reports/yearly");
  return response.data;
};