const router = require('express').Router()

const venueTypeController = require('../controllers/venue_type.controller21')

/**
 * @swagger
 * tags:
 *   name: VenueType
 *   description: Venue Type API
 */

/**
 * @swagger
 * /venue-type:
 *   post:
 *     summary: Create venue type
 *     tags: [VenueType]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - venue_id
 *               - type_id
 *             properties:
 *               venue_id:
 *                 type: integer
 *               type_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Venue type created
 */
router.post('/', venueTypeController.create)

/**
 * @swagger
 * /venue-type:
 *   get:
 *     summary: Get all venue types
 *     tags: [VenueType]
 *     responses:
 *       200:
 *         description: List of venue types
 */
router.get('/', venueTypeController.findAll)

/**
 * @swagger
 * /venue-type/{id}:
 *   get:
 *     summary: Get one venue type
 *     tags: [VenueType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Venue type found
 *       404:
 *         description: Venue type not found
 */
router.get('/:id', venueTypeController.findOne)

/**
 * @swagger
 * /venue-type/{id}:
 *   put:
 *     summary: Update venue type
 *     tags: [VenueType]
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
 *               venue_id:
 *                 type: integer
 *               type_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Venue type updated
 */
router.put('/:id', venueTypeController.update)

/**
 * @swagger
 * /venue-type/{id}:
 *   delete:
 *     summary: Delete venue type
 *     tags: [VenueType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Venue type deleted
 */
router.delete('/:id', venueTypeController.delete)

module.exports = router