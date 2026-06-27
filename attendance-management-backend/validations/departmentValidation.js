const { body } = require("express-validator");

const departmentValidation = [
  body("departmentName")
    .notEmpty()
    .withMessage("Department Name is required"),
];

module.exports = departmentValidation;