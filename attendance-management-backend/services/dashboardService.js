const { fn, col } = require("sequelize");
const Employee = require("../models/Employee");
const Attendance = require("../models/Attendance");
const Department = require("../models/Department");

const getDashboard = async () => {

    const totalEmployees = await Employee.count();

    const activeEmployees = await Employee.count({
        where: {
            status: "ACTIVE"
        }
    });

    const today = new Date().toISOString().split("T")[0];

    const presentToday = await Attendance.count({
        where: {
            attendanceDate: today,
            attendanceStatus: "PRESENT"
        }
    });

    const absentToday = activeEmployees - presentToday;

    const departmentWiseCount = await Employee.findAll({

        attributes: [

            "departmentId",

            [fn("COUNT", col("Employee.id")), "employeeCount"]

        ],

        include: [

            {
                model: Department,
                attributes: ["departmentName"]
            }

        ],

        group: ["departmentId"]

    });

    return {

        totalEmployees,

        activeEmployees,

        presentToday,

        absentToday,

        departmentWiseCount

    };

};

module.exports = {

    getDashboard

};