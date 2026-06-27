const express = require("express");
const router = express.Router();

const employeeController = require("../controllers/employeeController");

const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const employeeValidation = require("../validations/employeeValidation");
const validate = require("../middleware/validate");

/**
 * @swagger
 * tags:
 *   - name: Employees
 *     description: Employee Management APIs
 */

/**
 * @swagger
 * /api/employees:
 *   post:
 *     summary: Create Employee
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               employeeCode:
 *                 type: string
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               mobile:
 *                 type: string
 *               designation:
 *                 type: string
 *               status:
 *                 type: string
 *                 example: ACTIVE
 *               departmentId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Employee created successfully
 */
router.post(
  "/",
  verifyToken,
  authorizeRoles("ADMIN"),
  employeeValidation,
  validate,
  employeeController.createEmployee
);

/**
 * @swagger
 * /api/employees:
 *   get:
 *     summary: Get All Employees
 *     tags: [Employees]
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
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *       - in: query
 *         name: departmentId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           example: ASC
 *     responses:
 *       200:
 *         description: Employee list
 */
router.get(
  "/",
  verifyToken,
  employeeController.getAllEmployees
);

/**
 * @swagger
 * /api/employees/{id}:
 *   get:
 *     summary: Get Employee By ID
 *     tags: [Employees]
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
 *         description: Employee details
 */
router.get(
  "/:id",
  verifyToken,
  employeeController.getEmployeeById
);

/**
 * @swagger
 * /api/employees/{id}:
 *   put:
 *     summary: Update Employee
 *     tags: [Employees]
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
 *         description: Employee updated successfully
 */
router.put(
  "/:id",
  verifyToken,
  authorizeRoles("ADMIN"),
  employeeValidation,
  validate,
  employeeController.updateEmployee
);

/**
 * @swagger
 * /api/employees/{id}:
 *   delete:
 *     summary: Delete Employee
 *     tags: [Employees]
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
 *         description: Employee deleted successfully
 */
router.delete(
  "/:id",
  verifyToken,
  authorizeRoles("ADMIN"),
  employeeController.deleteEmployee
);

module.exports = router;