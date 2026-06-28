const dashboardService = require("../services/dashboardService");
const {
  successResponse,
  errorResponse,
} = require("../utils/apiResponse");

const getDashboard = async (req, res) => {
  try {
    const dashboard = await dashboardService.getDashboard();

    return successResponse(
      res,
      "Dashboard Data Retrieved Successfully",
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
  getDashboard,
};