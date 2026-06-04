const router = require("express").Router();
const cartItemController = require("../controllers/cartitem.controller5");

/**
 * @swagger
 * tags:
 *   name: CartItem
 *   description: CartItem API
 */

/**
 * @swagger
 * /cart-item:
 *   post:
 *     summary: Create cart item
 *     tags: [CartItem]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ticket_id:
 *                 type: integer
 *               cart_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: CartItem created
 */
router.post("/", cartItemController.create);

/**
 * @swagger
 * /cart-item:
 *   get:
 *     summary: Get all cart items
 *     tags: [CartItem]
 *     responses:
 *       200:
 *         description: List of cart items
 */
router.get("/", cartItemController.getAll);

/**
 * @swagger
 * /cart-item/{id}:
 *   get:
 *     summary: Get one cart item
 *     tags: [CartItem]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Single cart item
 */
router.get("/:id", cartItemController.getOne);

/**
 * @swagger
 * /cart-item/{id}:
 *   put:
 *     summary: Update cart item
 *     tags: [CartItem]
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
 *               ticket_id:
 *                 type: integer
 *               cart_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Updated cart item
 */
router.put("/:id", cartItemController.update);

/**
 * @swagger
 * /cart-item/{id}:
 *   delete:
 *     summary: Delete cart item
 *     tags: [CartItem]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: CartItem deleted
 */
router.delete("/:id", cartItemController.delete);

module.exports = router;