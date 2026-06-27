const { body } = require("express-validator");

const attendanceValidation = [
  body("employeeId")
    .notEmpty()
    .withMessage("Employee is required"),

  body("attendanceDate")
    .notEmpty()
    .withMessage("Attendance Date is required"),

  body("attendanceStatus")
    .notEmpty()
    .withMessage("Attendance Status is required"),
];

module.exports = attendanceValidation;