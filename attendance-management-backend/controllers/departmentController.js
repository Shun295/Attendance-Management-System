const departmentService = require("../services/departmentService");

const {
  successResponse,
  errorResponse,
} = require("../utils/apiResponse");

const createDepartment = async (req, res) => {
  try {
    const department = await departmentService.createDepartment(req.body);

    return successResponse(
      res,
      "Department created successfully",
      department,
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

const getAllDepartments = async (req, res) => {
  try {
    const departments = await departmentService.getAllDepartments();

    return successResponse(
      res,
      "Departments retrieved successfully",
      departments
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message,
      500
    );
  }
};

const getDepartmentById = async (req, res) => {
  try {
    const department = await departmentService.getDepartmentById(req.params.id);

    if (!department) {
      return errorResponse(
        res,
        "Department not found",
        404
      );
    }

    return successResponse(
      res,
      "Department retrieved successfully",
      department
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message,
      500
    );
  }
};

const updateDepartment = async (req, res) => {
  try {
    const department = await departmentService.updateDepartment(
      req.params.id,
      req.body
    );

    return successResponse(
      res,
      "Department updated successfully",
      department
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message,
      404
    );
  }
};

const deleteDepartment = async (req, res) => {
  try {
    await departmentService.deleteDepartment(req.params.id);

    return successResponse(
      res,
      "Department deleted successfully"
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message,
      404
    );
  }
};

module.exports = {
  createDepartment,
  getAllDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
};