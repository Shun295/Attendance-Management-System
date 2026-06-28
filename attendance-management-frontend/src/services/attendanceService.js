import axiosInstance from "../api/axiosConfig";

export const getAttendanceDashboard = async (
    page = 1,
    size = 10,
    search = "",
    departmentId = "",
    status = "",
    date = ""
) => {

    const response = await axiosInstance.get(
        "/attendance/dashboard",
        {
            params: {
                page,
                size,
                search,
                departmentId,
                status,
                date
            }
        }
    );

    return response.data;
};

export const markAttendance = async (attendance) => {

    const response = await axiosInstance.post(
        "/attendance",
        attendance
    );

    return response.data;
};

export const exportAttendance = async () => {

    return await axiosInstance.get(
        "/attendance/export",
        {
            responseType: "blob"
        }
    );

};

export const getEmployeeAttendanceHistory = async (employeeId) => {

    const response = await axiosInstance.get(
        `/attendance/employee/${employeeId}`
    );

    return response.data;

};