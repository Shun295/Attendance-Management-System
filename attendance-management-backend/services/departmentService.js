const Department = require("../models/Department");

const createDepartment = async (departmentData) => {
  return await Department.create(departmentData);
};

const getAllDepartments = async () => {
  return await Department.findAll({
    order: [["departmentName", "ASC"]],
  });
};

const getDepartmentById = async (id) => {
  return await Department.findByPk(id);
};

const updateDepartment = async (id, departmentData) => {
  const department = await Department.findByPk(id);

  if (!department) {
    throw new Error("Department not found");
  }

  await department.update(departmentData);

  return department;
};

const deleteDepartment = async (id) => {
  const department = await Department.findByPk(id);

  if (!department) {
    throw new Error("Department not found");
  }

  await department.destroy();

  return true;
};

module.exports = {
  createDepartment,
  getAllDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
};