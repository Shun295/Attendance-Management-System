import axiosInstance from "../api/axiosConfig";

export const getEmployees = async (
  page = 1,
  size = 10,
  search = "",
  status = "",
  departmentId = "",
  sortBy = "name",
  order = "ASC"
) => {
  const response = await axiosInstance.get("/employees", {
    params: {
      page,
      size,
      search,
      status,
      departmentId,
      sortBy,
      order,
    },
  });

  return response.data;
};

export const createEmployee = async (employee) => {
  const response = await axiosInstance.post("/employees", employee);
  return response.data;
};

export const updateEmployee = async (id, employee) => {
  const response = await axiosInstance.put(`/employees/${id}`, employee);
  return response.data;
};

export const deleteEmployee = async (id) => {
  const response = await axiosInstance.delete(`/employees/${id}`);
  return response.data;
};

export const getDepartments = async () => {
  const response = await axiosInstance.get("/departments");
  return response.data;
};

export const getEmployeeById = async (id) => {
  const response = await axiosInstance.get(`/employees/${id}`);
  return response.data;
};