const express = require("express");
const router = express.Router();

const departmentController = require("../controllers/departmentController");
const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const departmentValidation = require("../validations/departmentValidation");
const validate = require("../middleware/validate");

/**
 * @swagger
 * tags:
 *   - name: Departments
 *     description: Department Management APIs
 */

/**
 * @swagger
 * /api/departments:
 *   post:
 *     summary: Create Department
 *     tags: [Departments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               departmentName:
 *                 type: string
 *     responses:
 *       201:
 *         description: Department created successfully
 */
router.post(
  "/",
  verifyToken,
  authorizeRoles("ADMIN"),
  departmentValidation,
  validate,
  departmentController.createDepartment
);

/**
 * @swagger
 * /api/departments:
 *   get:
 *     summary: Get All Departments
 *     tags: [Departments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Department list
 */
router.get("/", verifyToken, departmentController.getAllDepartments);

/**
 * @swagger
 * /api/departments/{id}:
 *   get:
 *     summary: Get Department By ID
 *     tags: [Departments]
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
 *         description: Department details
 */
router.get("/:id", verifyToken, departmentController.getDepartmentById);

/**
 * @swagger
 * /api/departments/{id}:
 *   put:
 *     summary: Update Department
 *     tags: [Departments]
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
 *               departmentName:
 *                 type: string
 *                 example: IT
 *     responses:
 *       200:
 *         description: Department updated successfully
 */
router.put(
  "/:id",
  verifyToken,
  authorizeRoles("ADMIN"),
  departmentValidation,
  validate,
  departmentController.updateDepartment
);

/**
 * @swagger
 * /api/departments/{id}:
 *   delete:
 *     summary: Delete Department
 *     tags: [Departments]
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
 *         description: Department deleted
 */
router.delete(
  "/:id",
  verifyToken,
  authorizeRoles("ADMIN"),
  departmentController.deleteDepartment
);

module.exports = router;