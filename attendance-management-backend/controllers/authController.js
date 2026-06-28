// Bringing all functions from authService
const authService = require("../services/authService");

// Import common response utility
const {
  successResponse,
  errorResponse,
} = require("../utils/apiResponse");

const registerAdmin = async (req, res) => {
  try {
    const user = await authService.registerAdmin(req.body);

    return successResponse(
      res,
      "Admin Registered Successfully",
      user,
      201
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message,
      400
    );
  }
};

const login = async (req, res) => {
  try {
    const response = await authService.login(req.body);

    return successResponse(
      res,
      "Login Successful",
      response,
      200
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message,
      401
    );
  }
};

module.exports = {
  registerAdmin,
  login,
};