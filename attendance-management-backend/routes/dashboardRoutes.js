const express = require("express");
const router = express.Router();

const dashboardController = require("../controllers/dashboardController");

const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

/**
 * @swagger
 * tags:
 *   - name: Dashboard
 *     description: Dashboard Statistics APIs
 */

/**
 * @swagger
 * /api/dashboard:
 *   get:
 *     summary: Get Dashboard Statistics
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard statistics fetched successfully
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               data:
 *                 totalEmployees: 20
 *                 activeEmployees: 18
 *                 presentToday: 16
 *                 absentToday: 2
 *                 departmentWiseCount:
 *                   - departmentName: IT
 *                     employeeCount: 10
 *                   - departmentName: HR
 *                     employeeCount: 5
 */
router.get(
  "/",
  verifyToken,
  authorizeRoles("ADMIN"),
  dashboardController.getDashboard
);

module.exports = router;