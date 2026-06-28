const { body } = require("express-validator");

const attendanceUpdateValidation = [

    body("attendanceStatus")
        .notEmpty()
        .withMessage("Attendance Status is required"),

    body("checkInTime")
        .optional(),

    body("checkOutTime")
        .optional()

];

module.exports = attendanceUpdateValidation;