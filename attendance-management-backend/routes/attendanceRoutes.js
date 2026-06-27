const express = require("express");
const router = express.Router();

const attendanceController = require("../controllers/attendanceController");

const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const attendanceValidation = require("../validations/attendanceValidation");
const validate = require("../middleware/validate");

/**
 * @swagger
 * tags:
 *   - name: Attendance
 *     description: Attendance Management APIs
 */

/**
 * @swagger
 * /api/attendance/export:
 *   get:
 *     summary: Export Attendance Report (CSV)
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Attendance report downloaded successfully
 */
router.get(
  "/export",
  verifyToken,
  authorizeRoles("ADMIN"),
  attendanceController.exportAttendance
);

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
 *             properties:
 *               employeeId:
 *                 type: integer
 *               attendanceDate:
 *                 type: string
 *                 example: 2026-06-26
 *               checkInTime:
 *                 type: string
 *                 example: "09:00:00"
 *               checkOutTime:
 *                 type: string
 *                 example: "18:00:00"
 *               attendanceStatus:
 *                 type: string
 *                 example: PRESENT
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
 *         description: Attendance list
 */
router.get(
  "/",
  verifyToken,
  attendanceController.getAllAttendance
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
 *         description: Attendance details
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
 *     responses:
 *       200:
 *         description: Attendance updated successfully
 */
router.put(
  "/:id",
  verifyToken,
  authorizeRoles("ADMIN"),
  attendanceValidation,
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
 *         description: Attendance deleted successfully
 */
router.delete(
  "/:id",
  verifyToken,
  authorizeRoles("ADMIN"),
  attendanceController.deleteAttendance
);

module.exports = router;