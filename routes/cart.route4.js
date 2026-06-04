const router = require("express").Router();
const cartController = require("../controllers/cart.controller4");

/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: Cart API
 */

/**
 * @swagger
 * /cart:
 *   post:
 *     summary: Create cart
 *     tags: [Cart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Cart created
 */
router.post("/", cartController.create);

/**
 * @swagger
 * /cart:
 *   get:
 *     summary: Get all carts
 *     tags: [Cart]
 *     responses:
 *       200:
 *         description: List of carts
 */
router.get("/", cartController.getAll);

/**
 * @swagger
 * /cart/{id}:
 *   get:
 *     summary: Get one cart
 *     tags: [Cart]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Single cart
 */
router.get("/:id", cartController.getOne);

/**
 * @swagger
 * /cart/{id}:
 *   put:
 *     summary: Update cart
 *     tags: [Cart]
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
 *               status_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Updated cart
 */
router.put("/:id", cartController.update);

/**
 * @swagger
 * /cart/{id}:
 *   delete:
 *     summary: Delete cart
 *     tags: [Cart]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Cart deleted
 */
router.delete("/:id", cartController.delete);

module.exports = router;