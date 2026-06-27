const attendanceService = require("../services/attendanceService");

const markAttendance = async (req, res) => {

    try {

        const attendance = await attendanceService.markAttendance(req.body);

        res.status(201).json({
            success: true,
            message: "Attendance Marked Successfully",
            data: attendance
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

const getAttendanceById = async (req, res) => {

    try {

        const attendance = await attendanceService.getAttendanceById(req.params.id);

        res.status(200).json({
            success: true,
            data: attendance
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const getAllAttendance = async (req, res) => {

    try {

        const attendance = await attendanceService.getAllAttendance(
            req.query.page,
            req.query.size,
            req.query.employeeId,
            req.query.status,
            req.query.attendanceDate
        );

        res.status(200).json({
            success: true,
            data: attendance
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const updateAttendance = async (req, res) => {

    try {

        const attendance = await attendanceService.updateAttendance(
            req.params.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: "Attendance Updated Successfully",
            data: attendance
        });

    } catch (error) {

        res.status(404).json({
            success: false,
            message: error.message
        });

    }

};

const deleteAttendance = async (req, res) => {

    try {

        await attendanceService.deleteAttendance(req.params.id);

        res.status(200).json({
            success: true,
            message: "Attendance Deleted Successfully"
        });

    } catch (error) {

        res.status(404).json({
            success: false,
            message: error.message
        });

    }

};

const exportAttendance = async (req, res) => {

    try {

        const csv = await attendanceService.exportAttendance();

        res.header("Content-Type", "text/csv");

        res.attachment("attendance-report.csv");

        return res.send(csv);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};
module.exports = {
    markAttendance,
    getAttendanceById,
    getAllAttendance,
    updateAttendance,
    deleteAttendance,
    exportAttendance
};