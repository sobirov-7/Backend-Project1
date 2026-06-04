
const router = require("express").Router();
const customerCardController = require("../controllers/customercard.controller6");

/**
 * @swagger
 * tags:
 *   name: CustomerCard
 *   description: CustomerCard API
 */

/**
 * @swagger
 * /customer-card:
 *   post:
 *     summary: Create customer card
 *     tags: [CustomerCard]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: integer
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               number:
 *                 type: string
 *               year:
 *                 type: string
 *               month:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_main:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: CustomerCard created
 */
router.post("/", customerCardController.create);

/**
 * @swagger
 * /customer-card:
 *   get:
 *     summary: Get all customer cards
 *     tags: [CustomerCard]
 *     responses:
 *       200:
 *         description: List of customer cards
 */
router.get("/", customerCardController.getAll);

/**
 * @swagger
 * /customer-card/{id}:
 *   get:
 *     summary: Get one customer card
 *     tags: [CustomerCard]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Single customer card
 */
router.get("/:id", customerCardController.getOne);

/**
 * @swagger
 * /customer-card/{id}:
 *   put:
 *     summary: Update customer card
 *     tags: [CustomerCard]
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
 *               customer_id:
 *                 type: integer
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               number:
 *                 type: string
 *               year:
 *                 type: string
 *               month:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_main:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Updated customer card
 */
router.put("/:id", customerCardController.update);

/**
 * @swagger
 * /customer-card/{id}:
 *   delete:
 *     summary: Delete customer card
 *     tags: [CustomerCard]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: CustomerCard deleted
 */
router.delete("/:id", customerCardController.delete);

module.exports = router;