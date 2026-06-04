const router = require("express").Router();
const seatController = require("../controllers/seat.controller13");

/**
 * @swagger
 * tags:
 *   name: Seat
 *   description: Seat API
 */

/**
 * @swagger
 * /seat:
 *   post:
 *     summary: Create seat
 *     tags: [Seat]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sector:
 *                 type: integer
 *               row_number:
 *                 type: integer
 *               number:
 *                 type: integer
 *               venue_id:
 *                 type: integer
 *               seat_type_id:
 *                 type: integer
 *               location_in_schema:
 *                 type: object
 *                 example:
 *                   type: Point
 *                   coordinates: [69.2401, 41.2995]
 *     responses:
 *       201:
 *         description: Seat created
 */
router.post("/", seatController.create);

/**
 * @swagger
 * /seat:
 *   get:
 *     summary: Get all seats
 *     tags: [Seat]
 *     responses:
 *       200:
 *         description: List of seats
 */
router.get("/", seatController.getAll);

/**
 * @swagger
 * /seat/{id}:
 *   get:
 *     summary: Get one seat
 *     tags: [Seat]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Single seat
 */
router.get("/:id", seatController.getOne);

/**
 * @swagger
 * /seat/{id}:
 *   put:
 *     summary: Update seat
 *     tags: [Seat]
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
 *               sector:
 *                 type: integer
 *               row_number:
 *                 type: integer
 *               number:
 *                 type: integer
 *               venue_id:
 *                 type: integer
 *               seat_type_id:
 *                 type: integer
 *               location_in_schema:
 *                 type: object
 *                 example:
 *                   type: Point
 *                   coordinates: [69.2401, 41.2995]
 *     responses:
 *       200:
 *         description: Updated seat
 */
router.put("/:id", seatController.update);

/**
 * @swagger
 * /seat/{id}:
 *   delete:
 *     summary: Delete seat
 *     tags: [Seat]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Seat deleted
 */
router.delete("/:id", seatController.delete);

module.exports = router;