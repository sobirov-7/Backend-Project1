const router = require("express").Router()
const adminController = require("../controllers/admin.controller7")

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin API
 */

/**
 * @swagger
 * /admin:
 *   post:
 *     summary: Create admin
 *     tags: [Admin]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               login:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_creator:
 *                 type: boolean
 *               hashed_refresh_token:
 *                 type: string
 *     responses:
 *       201:
 *         description: Admin created
 */
router.post("/", adminController.create)

/**
 * @swagger
 * /admin:
 *   get:
 *     summary: Get all admins
 *     tags: [Admin]
 *     responses:
 *       200:
 *         description: List of admins
 */
router.get("/", adminController.getAll)

/**
 * @swagger
 * /admin/{id}:
 *   get:
 *     summary: Get one admin
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Single admin
 */
router.get("/:id", adminController.getOne)

/**
 * @swagger
 * /admin/{id}:
 *   put:
 *     summary: Update admin
 *     tags: [Admin]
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
 *               name:
 *                 type: string
 *               login:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_creator:
 *                 type: boolean
 *               hashed_refresh_token:
 *                 type: string
 *     responses:
 *       200:
 *         description: Updated admin
 */
router.put("/:id", adminController.update)

/**
 * @swagger
 * /admin/{id}:
 *   delete:
 *     summary: Delete admin
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Admin deleted
 */
router.delete("/:id", adminController.delete)

module.exports = router