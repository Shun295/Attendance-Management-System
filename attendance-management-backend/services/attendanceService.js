const { Op } = require("sequelize");
const Attendance = require("../models/Attendance");
const Employee = require("../models/Employee");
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
                model: Employee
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
module.exports = {
    markAttendance,
    getAttendanceById,
    getAllAttendance,
    updateAttendance,
    deleteAttendance,
    exportAttendance
};