const router = require('express').Router()
const controller = require('../controllers/event_type.controller15')

/**
 * @swagger
 * tags:
 *   name: Event Type
 *   description: Event type CRUD API
 */

/**
 * @swagger
 * /event-type:
 *   post:
 *     summary: Create event type
 *     tags: [Event Type]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Concert
 *     responses:
 *       201:
 *         description: Event type created
 *       400:
 *         description: Validation error
 */
router.post('/', controller.create)

/**
 * @swagger
 * /event-type:
 *   get:
 *     summary: Get all event types
 *     tags: [Event Type]
 *     responses:
 *       200:
 *         description: List of event types
 */
router.get('/', controller.findAll)

/**
 * @swagger
 * /event-type/{id}:
 *   get:
 *     summary: Get event type by id
 *     tags: [Event Type]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Event type found
 *       404:
 *         description: Not found
 */
router.get('/:id', controller.findOne)

/**
 * @swagger
 * /event-type/{id}:
 *   put:
 *     summary: Update event type
 *     tags: [Event Type]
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
 *                 example: Updated name
 *     responses:
 *       200:
 *         description: Updated successfully
 *       404:
 *         description: Not found
 */
router.put('/:id', controller.update)

/**
 * @swagger
 * /event-type/{id}:
 *   delete:
 *     summary: Delete event type
 *     tags: [Event Type]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Deleted successfully
 *       404:
 *         description: Not found
 */
router.delete('/:id', controller.delete)

module.exports = router