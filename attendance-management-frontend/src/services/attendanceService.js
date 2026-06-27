import axiosInstance from "../api/axiosConfig";

export const getEmployees = async () => {
  const response = await axiosInstance.get("/employees");
  return response.data;
};

export const markAttendance = async (attendance) => {
  const response = await axiosInstance.post("/attendance", attendance);
  return response.data;
};

export const exportAttendance = async () => {
  const response = await axiosInstance.get(
    "/attendance/export",
    {
      responseType: "blob",
    }
  );

  return response;
};
export const getAttendance = async () => {
  const response = await axiosInstance.get("/attendance");
  return response.data;
};