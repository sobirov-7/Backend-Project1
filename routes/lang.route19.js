const router = require('express').Router()

const langController = require('../controllers/lang.controller19')

/**
 * @swagger
 * tags:
 *   name: Lang
 *   description: Lang API
 */

/**
 * @swagger
 * /lang:
 *   post:
 *     summary: Create lang
 *     tags: [Lang]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Lang created
 */
router.post('/', langController.create)

/**
 * @swagger
 * /lang:
 *   get:
 *     summary: Get all langs
 *     tags: [Lang]
 *     responses:
 *       200:
 *         description: List of langs
 */
router.get('/', langController.findAll)

/**
 * @swagger
 * /lang/{id}:
 *   get:
 *     summary: Get one lang
 *     tags: [Lang]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lang found
 *       404:
 *         description: Lang not found
 */
router.get('/:id', langController.findOne)

/**
 * @swagger
 * /lang/{id}:
 *   put:
 *     summary: Update lang
 *     tags: [Lang]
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
 *     responses:
 *       200:
 *         description: Lang updated
 */
router.put('/:id', langController.update)

/**
 * @swagger
 * /lang/{id}:
 *   delete:
 *     summary: Delete lang
 *     tags: [Lang]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lang deleted
 */
router.delete('/:id', langController.delete)

module.exports = router