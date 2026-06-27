const { Op } = require("sequelize");
const Employee = require("../models/Employee");
const Department = require("../models/Department");

const createEmployee = async (employeeData) => {
  return await Employee.create(employeeData);
};

const getEmployeeById = async (id) => {
  return await Employee.findByPk(id, {
    include: [
      {
        model: Department,
        attributes: ["id", "departmentName"],
      },
    ],
  });
};

const getAllEmployees = async (
  page = 1,
  size = 10,
  search = "",
  status,
  departmentId,
  sortBy = "id",
  order = "ASC"
) => {
  const offset = (page - 1) * size;

  const where = {};

  if (search) {
    where[Op.or] = [
      {
        name: {
          [Op.like]: `%${search}%`,
        },
      },
      {
        employeeCode: {
          [Op.like]: `%${search}%`,
        },
      },
      {
        email: {
          [Op.like]: `%${search}%`,
        },
      },
    ];
  }

  if (status) {
    where.status = status;
  }

  if (departmentId) {
    where.departmentId = departmentId;
  }

  const { rows, count } = await Employee.findAndCountAll({
    where,

    include: [
      {
        model: Department,
        attributes: ["id", "departmentName"],
      },
    ],

    limit: Number(size),
    offset: Number(offset),

    order: [[sortBy, order]],
  });

  return {
    totalRecords: count,
    totalPages: Math.ceil(count / size),
    currentPage: Number(page),
    employees: rows,
  };
};

const updateEmployee = async (id, employeeData) => {
  const employee = await Employee.findByPk(id);

  if (!employee) {
    throw new Error("Employee not found");
  }

  await employee.update(employeeData);

  return employee;
};

const deleteEmployee = async (id) => {
  const employee = await Employee.findByPk(id);

  if (!employee) {
    throw new Error("Employee not found");
  }

  await employee.destroy();

  return true;
};

module.exports = {
  createEmployee,
  getEmployeeById,
  getAllEmployees,
  updateEmployee,
  deleteEmployee,
};