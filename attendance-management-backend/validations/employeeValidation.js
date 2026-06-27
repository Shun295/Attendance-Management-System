const { body } = require("express-validator");

const employeeValidation = [

    body("employeeCode")
        .notEmpty()
        .withMessage("Employee Code is required"),

    body("name")
        .notEmpty()
        .withMessage("Employee Name is required"),

    body("email")
        .isEmail()
        .withMessage("Invalid Email"),

    body("mobile")
        .isLength({
            min:10,
            max:10
        })
        .withMessage("Mobile must be 10 digits"),

    body("designation")
        .notEmpty()
        .withMessage("Designation is required"),

    body("departmentId")
        .notEmpty()
        .withMessage("Department is required")

];

module.exports = employeeValidation;