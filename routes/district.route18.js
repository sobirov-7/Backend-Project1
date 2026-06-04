const router = require('express').Router()

const districtController = require('../controllers/district.controller18')

/**
 * @swagger
 * tags:
 *   name: District
 *   description: District API
 */

/**
 * @swagger
 * /district:
 *   post:
 *     summary: Create district
 *     tags: [District]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - region_id
 *             properties:
 *               name:
 *                 type: string
 *               region_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: District created
 */
router.post('/', districtController.create)

/**
 * @swagger
 * /district:
 *   get:
 *     summary: Get all districts
 *     tags: [District]
 *     responses:
 *       200:
 *         description: List of districts
 */
router.get('/', districtController.findAll)

/**
 * @swagger
 * /district/{id}:
 *   get:
 *     summary: Get one district
 *     tags: [District]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: District found
 *       404:
 *         description: District not found
 */
router.get('/:id', districtController.findOne)

/**
 * @swagger
 * /district/{id}:
 *   put:
 *     summary: Update district
 *     tags: [District]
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
 *               region_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: District updated
 */
router.put('/:id', districtController.update)

/**
 * @swagger
 * /district/{id}:
 *   delete:
 *     summary: Delete district
 *     tags: [District]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: District deleted
 */
router.delete('/:id', districtController.delete)

module.exports = router