const { Op } = require("sequelize");
const Attendance = require("../models/Attendance");
const Employee = require("../models/Employee");
const Department = require("../models/Department");
const exportToCSV = require("../utils/csvExporter");

const markAttendance = async (attendanceData) => {

    const existingAttendance = await Attendance.findOne({
        where: {
            employeeId: attendanceData.employeeId,
            attendanceDate: attendanceData.attendanceDate
        }
    });

    if (existingAttendance) {
        throw new Error("Attendance already marked for this employee today");
    }

    return await Attendance.create(attendanceData);
};

const getAttendanceById = async (id) => {

    return await Attendance.findByPk(id, {
        include: Employee
    });

};

const getAllAttendance = async (
    page = 1,
    size = 10,
    employeeId,
    status,
    attendanceDate
) => {

    const where = {};

    if (employeeId) where.employeeId = employeeId;

    if (status) where.attendanceStatus = status;

    if (attendanceDate) where.attendanceDate = attendanceDate;

    const offset = (page - 1) * size;

    const { rows, count } = await Attendance.findAndCountAll({

        where,

        include: [
    {
        model: Employee,

        include: [
            {
                model: Department,
                attributes: ["id", "departmentName"]
            }
        ]
    }
],

        limit: parseInt(size),
        offset: parseInt(offset),

        order: [["attendanceDate", "DESC"]]

    });

    return {
        totalRecords: count,
        totalPages: Math.ceil(count / size),
        currentPage: Number(page),
        attendance: rows
    };

};

const updateAttendance = async (id, attendanceData) => {

    const attendance = await Attendance.findByPk(id);

    if (!attendance) {
        throw new Error("Attendance not found");
    }

    await attendance.update(attendanceData);

    return attendance;

};

const deleteAttendance = async (id) => {

    const attendance = await Attendance.findByPk(id);

    if (!attendance) {
        throw new Error("Attendance not found");
    }

    await attendance.destroy();

    return true;

};

const exportAttendance = async () => {

    const attendance = await Attendance.findAll({
        raw: true
    });

    return exportToCSV(attendance);

};

const getAttendanceSummary = async () => {

    const today = new Date().toISOString().split("T")[0];

    const presentToday = await Attendance.count({
        where: {
            attendanceDate: today,
            attendanceStatus: "PRESENT"
        }
    });

    const absentToday = await Attendance.count({
        where: {
            attendanceDate: today,
            attendanceStatus: "ABSENT"
        }
    });

    const halfDay = await Attendance.count({
        where: {
            attendanceDate: today,
            attendanceStatus: "HALF_DAY"
        }
    });

    const totalAttendance = await Attendance.count({
        where: {
            attendanceDate: today
        }
    });

    return {
        totalAttendance,
        presentToday,
        absentToday,
        halfDay
    };
};

const getEmployeeAttendanceHistory = async (employeeId) => {

    return await Attendance.findAll({

        where: {
            employeeId
        },

        include: [Employee],

        order: [
            ["attendanceDate", "DESC"]
        ]

    });

};

const getAttendanceDashboard = async (

    page = 1,

    size = 10,

    search = "",

    departmentId,

    status,

    date

) => {

    const { Op } = require("sequelize");

    const employeeWhere = {};

    const attendanceWhere = {};

    if (search) {

        employeeWhere.name = {

            [Op.like]: `%${search}%`

        };

    }

    if (departmentId) {

        employeeWhere.departmentId =
            departmentId;

    }

    if (status) {

        attendanceWhere.attendanceStatus =
            status;

    }

    if (date) {

        attendanceWhere.attendanceDate =
            date;

    }

    const offset =
        (page - 1) * size;

    const { rows, count } =
        await Attendance.findAndCountAll({

            where: attendanceWhere,

            include: [

                {

                    model: Employee,

                    where: employeeWhere,

                    include: [

                        {

                            model: Department,

                            attributes: [

                                "id",

                                "departmentName"

                            ]

                        }

                    ]

                }

            ],

            limit: Number(size),

            offset: Number(offset),

            order: [

                ["attendanceDate", "DESC"]

            ]

        });

    const today =
        new Date().toISOString().split("T")[0];

    const totalAttendance =
        await Attendance.count();

    const presentToday =
        await Attendance.count({

            where: {

                attendanceDate: today,

                attendanceStatus: "PRESENT"

            }

        });

    const absentToday =
        await Attendance.count({

            where: {

                attendanceDate: today,

                attendanceStatus: "ABSENT"

            }

        });

    const halfDay =
        await Attendance.count({

            where: {

                attendanceDate: today,

                attendanceStatus: "HALF_DAY"

            }

        });

    const attendancePercentage =
        totalAttendance === 0

            ? 0

            : (

                (presentToday /

                    totalAttendance) *

                100

            ).toFixed(1);

    return {

        summary: {

            totalAttendance,

            presentToday,

            absentToday,

            halfDay,

            attendancePercentage

        },

        attendance: rows,

        pagination: {

            totalRecords: count,

            totalPages:
                Math.ceil(count / size),

            currentPage:
                Number(page)

        }

    };

};
module.exports = {

    markAttendance,

    getAttendanceById,

    getAllAttendance,

    updateAttendance,

    deleteAttendance,

    exportAttendance,

    getAttendanceSummary,

    getEmployeeAttendanceHistory,

    getAttendanceDashboard

};