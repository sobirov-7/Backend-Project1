const router = require('express').Router()

const seatTypeController = require('../controllers/seat_type.controller14')

/**
 * @swagger
 * tags:
 *   name: SeatType
 *   description: Seat Type API
 */

/**
 * @swagger
 * /seat-type:
 *   post:
 *     summary: Create seat type
 *     tags: [SeatType]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *             required:
 *               - name
 *     responses:
 *       201:
 *         description: Seat type created
 */
router.post('/', seatTypeController.create)

/**
 * @swagger
 * /seat-type:
 *   get:
 *     summary: Get all seat types
 *     tags: [SeatType]
 *     responses:
 *       200:
 *         description: List of seat types
 */
router.get('/', seatTypeController.findAll)

/**
 * @swagger
 * /seat-type/{id}:
 *   get:
 *     summary: Get one seat type
 *     tags: [SeatType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: One seat type
 */
router.get('/:id', seatTypeController.findOne)

/**
 * @swagger
 * /seat-type/{id}:
 *   put:
 *     summary: Update seat type
 *     tags: [SeatType]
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
 *         description: Seat type updated
 */
router.put('/:id', seatTypeController.update)

/**
 * @swagger
 * /seat-type/{id}:
 *   delete:
 *     summary: Delete seat type
 *     tags: [SeatType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Seat type deleted
 */
router.delete('/:id', seatTypeController.delete)

module.exports = router