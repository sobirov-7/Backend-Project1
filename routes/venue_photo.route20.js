const router = require('express').Router()

const venuePhotoController = require('../controllers/venue_photo.controller20')

/**
 * @swagger
 * tags:
 *   name: VenuePhoto
 *   description: Venue Photo API
 */

/**
 * @swagger
 * /venue-photo:
 *   post:
 *     summary: Create venue photo
 *     tags: [VenuePhoto]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - venue_id
 *               - url
 *             properties:
 *               venue_id:
 *                 type: integer
 *               url:
 *                 type: string
 *     responses:
 *       201:
 *         description: Venue photo created
 */
router.post('/', venuePhotoController.create)

/**
 * @swagger
 * /venue-photo:
 *   get:
 *     summary: Get all venue photos
 *     tags: [VenuePhoto]
 *     responses:
 *       200:
 *         description: List of venue photos
 */
router.get('/', venuePhotoController.findAll)

/**
 * @swagger
 * /venue-photo/{id}:
 *   get:
 *     summary: Get one venue photo
 *     tags: [VenuePhoto]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Venue photo found
 *       404:
 *         description: Venue photo not found
 */
router.get('/:id', venuePhotoController.findOne)

/**
 * @swagger
 * /venue-photo/{id}:
 *   put:
 *     summary: Update venue photo
 *     tags: [VenuePhoto]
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
 *               url:
 *                 type: string
 *     responses:
 *       200:
 *         description: Venue photo updated
 */
router.put('/:id', venuePhotoController.update)

/**
 * @swagger
 * /venue-photo/{id}:
 *   delete:
 *     summary: Delete venue photo
 *     tags: [VenuePhoto]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Venue photo deleted
 */
router.delete('/:id', venuePhotoController.delete)

module.exports = router