const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const {
  registerValidation,
  loginValidation,
} = require("../validations/authValidation");
const validate = require("../middleware/validate");

/**
 * @swagger
 * tags:
 *   name: Authentication
 *   description: Authentication APIs
 */

/**
 * @swagger
 * /api/auth/register-admin:
 *   post:
 *     summary: Register Admin
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: Admin registered successfully
 */
router.post(
  "/register-admin",
  registerValidation,
  validate,
  authController.registerAdmin
);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post(
  "/login",
  loginValidation,
  validate,
  authController.login
);

module.exports = router;