const express = require("express");
const router = express.Router();

const attendanceController = require("../controllers/attendanceController");

const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const attendanceValidation = require("../validations/attendanceValidation");
const attendanceUpdateValidation = require("../validations/attendanceUpdateValidation");
const validate = require("../middleware/validate");

/**
 * @swagger
 * tags:
 *   - name: Attendance
 *     description: Attendance Management APIs
 */

/**
 * @swagger
 * /api/attendance:
 *   post:
 *     summary: Mark Attendance
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - employeeId
 *               - attendanceDate
 *               - attendanceStatus
 *             properties:
 *               employeeId:
 *                 type: integer
 *                 example: 2
 *               attendanceDate:
 *                 type: string
 *                 example: 2026-06-28
 *               attendanceStatus:
 *                 type: string
 *                 example: PRESENT
 *               checkInTime:
 *                 type: string
 *                 example: "09:00:00"
 *               checkOutTime:
 *                 type: string
 *                 example: "18:00:00"
 *     responses:
 *       201:
 *         description: Attendance marked successfully
 */
router.post(
    "/",
    verifyToken,
    attendanceValidation,
    validate,
    attendanceController.markAttendance
);

/**
 * @swagger
 * /api/attendance:
 *   get:
 *     summary: Get All Attendance Records
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: size
 *         schema:
 *           type: integer
 *       - in: query
 *         name: employeeId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *       - in: query
 *         name: attendanceDate
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Attendance List Retrieved Successfully
 */
router.get(
    "/",
    verifyToken,
    attendanceController.getAllAttendance
);

/**
 * @swagger
 * /api/attendance/dashboard:
 *   get:
 *     summary: Attendance Dashboard
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Attendance Dashboard Retrieved Successfully
 */
router.get(
    "/dashboard",
    verifyToken,
    attendanceController.getAttendanceDashboard
);

/**
 * @swagger
 * /api/attendance/summary:
 *   get:
 *     summary: Attendance Summary
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Attendance Summary Retrieved Successfully
 */
router.get(
    "/summary",
    verifyToken,
    attendanceController.getAttendanceSummary
);

/**
 * @swagger
 * /api/attendance/employee/{employeeId}:
 *   get:
 *     summary: Employee Attendance History
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: employeeId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Employee Attendance History Retrieved Successfully
 */
router.get(
    "/employee/:employeeId",
    verifyToken,
    attendanceController.getEmployeeAttendanceHistory
);

/**
 * @swagger
 * /api/attendance/export:
 *   get:
 *     summary: Export Attendance CSV
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Attendance exported successfully
 */
router.get(
    "/export",
    verifyToken,
    authorizeRoles("ADMIN"),
    attendanceController.exportAttendance
);

/**
 * @swagger
 * /api/attendance/{id}:
 *   get:
 *     summary: Get Attendance By ID
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Attendance Retrieved Successfully
 */
router.get(
    "/:id",
    verifyToken,
    attendanceController.getAttendanceById
);

/**
 * @swagger
 * /api/attendance/{id}:
 *   put:
 *     summary: Update Attendance
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               attendanceStatus:
 *                 type: string
 *                 example: PRESENT
 *               checkInTime:
 *                 type: string
 *                 example: "09:00:00"
 *               checkOutTime:
 *                 type: string
 *                 example: "18:00:00"
 *     responses:
 *       200:
 *         description: Attendance Updated Successfully
 */
router.put(
    "/:id",
    verifyToken,
    authorizeRoles("ADMIN"),
    attendanceUpdateValidation,
    validate,
    attendanceController.updateAttendance
);

/**
 * @swagger
 * /api/attendance/{id}:
 *   delete:
 *     summary: Delete Attendance
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Attendance Deleted Successfully
 */
router.delete(
    "/:id",
    verifyToken,
    authorizeRoles("ADMIN"),
    attendanceController.deleteAttendance
);

module.exports = router;