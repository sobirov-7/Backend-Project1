const { Router } = require("express")
const DeliveryMethodController = require("../controllers/delivery_method.controller2")

const router = Router()


/**
 * @swagger
 * tags:
 *   - name: Delivery Methods
 *     description: Delivery Method boshqaruvi
 */


/**
 * @swagger
 * /deliveryMethods/createDeliveryMethod:
 *   post:
 *     summary: Yangi delivery method yaratish
 *     tags: [Delivery Methods]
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
 *       201:
 *         description: Delivery method yaratildi
 *       400:
 *         description: Validation error
 *       409:
 *         description: Delivery method mavjud
 *       500:
 *         description: Server error
 */
router.post(
	"/createDeliveryMethod",
	DeliveryMethodController.createDeliveryMethod
)


/**
 * @swagger
 * /deliveryMethods/getDeliveryMethods:
 *   get:
 *     tags: [Delivery Methods]
 *     summary: Barcha delivery methodlarni olish
 *     responses:
 *       200:
 *         description: Delivery methods list
 *       500:
 *         description: Server error
 */
router.get(
	"/getDeliveryMethods",
	DeliveryMethodController.getDeliveryMethods
)


/**
 * @swagger
 * /deliveryMethods/searchDeliveryMethod:
 *   get:
 *     tags:
 *       - Delivery Methods
 *     summary: Delivery method qidirish
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Delivery method nomi
 *     responses:
 *       200:
 *         description: Topilgan delivery methods
 *       400:
 *         description: Query required
 *       500:
 *         description: Server error
 */
router.get(
	"/searchDeliveryMethod",
	DeliveryMethodController.searchDeliveryMethod
)


/**
 * @swagger
 * /deliveryMethods/getDeliveryMethodById/{id}:
 *   get:
 *     tags:
 *       - Delivery Methods
 *     summary: ID orqali delivery method olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Delivery Method ID
 *     responses:
 *       200:
 *         description: Delivery method data
 *       404:
 *         description: Delivery method not found
 *       500:
 *         description: Server error
 */
router.get(
	"/getDeliveryMethodById/:id",
	DeliveryMethodController.getDeliveryMethodById
)


/**
 * @swagger
 * /deliveryMethods/updateDeliveryMethod/{id}:
 *   put:
 *     tags:
 *       - Delivery Methods
 *     summary: Delivery method update qilish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Delivery Method ID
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
 *         description: Delivery method updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Delivery method not found
 *       500:
 *         description: Server error
 */
router.put(
	"/updateDeliveryMethod/:id",
	DeliveryMethodController.updateDeliveryMethod
)


/**
 * @swagger
 * /deliveryMethods/deleteDeliveryMethod/{id}:
 *   delete:
 *     tags:
 *       - Delivery Methods
 *     summary: Delivery method o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Delivery Method ID
 *     responses:
 *       200:
 *         description: Delivery method deleted
 *       404:
 *         description: Delivery method not found
 *       500:
 *         description: Server error
 */
router.delete(
	"/deleteDeliveryMethod/:id",
	DeliveryMethodController.deleteDeliveryMethod
)

module.exports = router