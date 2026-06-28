const attendanceService = require("../services/attendanceService");
const {
  successResponse,
  errorResponse,
} = require("../utils/apiResponse");

const markAttendance = async (req, res) => {
  try {
    const attendance = await attendanceService.markAttendance(req.body);

    return successResponse(
      res,
      "Attendance Marked Successfully",
      attendance,
      201
    );
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
};

const getAttendanceById = async (req, res) => {
  try {
    const attendance = await attendanceService.getAttendanceById(
      req.params.id
    );

    return successResponse(
      res,
      "Attendance Retrieved Successfully",
      attendance
    );
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

const getAllAttendance = async (req, res) => {
  try {
    const attendance = await attendanceService.getAllAttendance(
      req.query.page,
      req.query.size,
      req.query.employeeId,
      req.query.status,
      req.query.attendanceDate
    );

    return successResponse(
      res,
      "Attendance List Retrieved Successfully",
      attendance
    );
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

const updateAttendance = async (req, res) => {
  try {
    const attendance = await attendanceService.updateAttendance(
      req.params.id,
      req.body
    );

    return successResponse(
      res,
      "Attendance Updated Successfully",
      attendance
    );
  } catch (error) {
    return errorResponse(res, error.message, 404);
  }
};

const deleteAttendance = async (req, res) => {
  try {
    await attendanceService.deleteAttendance(req.params.id);

    return successResponse(
      res,
      "Attendance Deleted Successfully"
    );
  } catch (error) {
    return errorResponse(res, error.message, 404);
  }
};

const exportAttendance = async (req, res) => {
  try {
    const csv = await attendanceService.exportAttendance();

    res.header("Content-Type", "text/csv");
    res.attachment("attendance-report.csv");

    return res.send(csv);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

const getAttendanceSummary = async (req, res) => {
    try {
        const summary = await attendanceService.getAttendanceSummary();

        return successResponse(
            res,
            "Attendance Summary Retrieved Successfully",
            summary
        );
    } catch (error) {
        return errorResponse(res, error.message, 500);
    }
};

const getEmployeeAttendanceHistory = async (req, res) => {
    try {
        const history =
            await attendanceService.getEmployeeAttendanceHistory(
                req.params.employeeId
            );

        return successResponse(
            res,
            "Attendance History Retrieved Successfully",
            history
        );
    } catch (error) {
        return errorResponse(res, error.message, 500);
    }
};

const getAttendanceDashboard = async (req, res) => {

    try {

        const dashboard =
            await attendanceService.getAttendanceDashboard(
                req.query.page,
                req.query.size,
                req.query.search,
                req.query.departmentId,
                req.query.status,
                req.query.date
            );

        return successResponse(
            res,
            "Attendance Dashboard Retrieved Successfully",
            dashboard
        );

    } catch (error) {

        return errorResponse(
            res,
            error.message,
            500
        );

    }

};

module.exports = {

    markAttendance,

    getAttendanceById,

    getAllAttendance,

    updateAttendance,

    deleteAttendance,

    exportAttendance,

    getAttendanceSummary,

    getEmployeeAttendanceHistory,

    getAttendanceDashboard

};