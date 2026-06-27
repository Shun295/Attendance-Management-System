import axiosInstance from "../api/axiosConfig";

export const getDashboardData = async () => {
  const response = await axiosInstance.get("/dashboard");
  return response.data;
};