const router = require('express').Router()
const controller = require('../controllers/human_category.controller16')

/**
 * @swagger
 * tags:
 *   name: Human Category
 *   description: Human category CRUD API
 */

/**
 * @swagger
 * /human-category:
 *   post:
 *     summary: Create human category
 *     tags: [Human Category]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - start_age
 *               - finish_age
 *               - gender
 *             properties:
 *               name:
 *                 type: string
 *                 example: Adult
 *               start_age:
 *                 type: integer
 *                 example: 18
 *               finish_age:
 *                 type: integer
 *                 example: 60
 *               gender:
 *                 type: string
 *                 enum: [male, female]
 *                 example: male
 *     responses:
 *       201:
 *         description: Created successfully
 *       400:
 *         description: Validation error
 */
router.post('/', controller.create)

/**
 * @swagger
 * /human-category:
 *   get:
 *     summary: Get all human categories
 *     tags: [Human Category]
 *     responses:
 *       200:
 *         description: List of human categories
 */
router.get('/', controller.findAll)

/**
 * @swagger
 * /human-category/{id}:
 *   get:
 *     summary: Get human category by id
 *     tags: [Human Category]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Found
 *       404:
 *         description: Not found
 */
router.get('/:id', controller.findOne)

/**
 * @swagger
 * /human-category/{id}:
 *   put:
 *     summary: Update human category
 *     tags: [Human Category]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               start_age:
 *                 type: integer
 *               finish_age:
 *                 type: integer
 *               gender:
 *                 type: string
 *                 enum: [male, female]
 *     responses:
 *       200:
 *         description: Updated successfully
 *       404:
 *         description: Not found
 */
router.put('/:id', controller.update)

/**
 * @swagger
 * /human-category/{id}:
 *   delete:
 *     summary: Delete human category
 *     tags: [Human Category]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Deleted successfully
 *       404:
 *         description: Not found
 */
router.delete('/:id', controller.delete)

module.exports = router