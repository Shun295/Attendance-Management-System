const authService = require("../services/authService");

const registerAdmin = async (req, res) => {
  try {
    const user = await authService.registerAdmin(req.body);

    res.status(201).json({
      success: true,
      message: "Admin Registered Successfully",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const response = await authService.login(req.body);

    res.status(200).json({
      success: true,
      message: "Login Successful",
      data: response,
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  registerAdmin,
  login,
};