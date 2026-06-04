const router = require('express').Router();
const venueController = require('../controllers/venue.controller17');

/**
 * @swagger
 * tags:
 *   name: Venue
 *   description: Venue CRUD API
 */

/**
 * @swagger
 * /api/v1/venues:
 *   post:
 *     summary: Create a new venue
 *     tags: [Venue]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - address
 *               - region_id
 *               - district_id
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               location:
 *                 type: string
 *               site:
 *                 type: string
 *               phone:
 *                 type: string
 *               schema:
 *                 type: object
 *                 example:
 *                   type: Point
 *                   coordinates: [69.2401, 41.2995]
 *               region_id:
 *                 type: number
 *               district_id:
 *                 type: number
 *     responses:
 *       201:
 *         description: Venue created
 */
router.post('/', venueController.create);

/**
 * @swagger
 * /api/v1/venues:
 *   get:
 *     summary: Get all venues
 *     tags: [Venue]
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/', venueController.findAll);

/**
 * @swagger
 * /api/v1/venues/{id}:
 *   get:
 *     summary: Get venue by ID
 *     tags: [Venue]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Success
 *       404:
 *         description: Not found
 */
router.get('/:id', venueController.findOne);

/**
 * @swagger
 * /api/v1/venues/{id}:
 *   put:
 *     summary: Update venue
 *     tags: [Venue]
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
 *     responses:
 *       200:
 *         description: Updated
 */
router.put('/:id', venueController.update);

/**
 * @swagger
 * /api/v1/venues/{id}:
 *   delete:
 *     summary: Delete venue
 *     tags: [Venue]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete('/:id', venueController.delete);

module.exports = router;