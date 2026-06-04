const { Router } = require("express")
const PaymentMethodController = require("../controllers/payment_method.controller1")

const router = Router()


/**
 * @swagger
 * tags:
 *   - name: Payment Methods
 *     description: Payment Method boshqaruvi
 */


/**
 * @swagger
 * /paymentMethods/createPaymentMethod:
 *   post:
 *     summary: Yangi payment method yaratish
 *     tags: [Payment Methods]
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
 *         description: Payment method yaratildi
 *       400:
 *         description: Validation error
 *       409:
 *         description: Payment method mavjud
 *       500:
 *         description: Server error
 */
router.post(
	"/createPaymentMethod",
	PaymentMethodController.createPaymentMethod
)


/**
 * @swagger
 * /paymentMethods/getPaymentMethods:
 *   get:
 *     tags: [Payment Methods]
 *     summary: Barcha payment methodlarni olish
 *     responses:
 *       200:
 *         description: Payment methods list
 *       500:
 *         description: Server error
 */
router.get(
	"/getPaymentMethods",
	PaymentMethodController.getPaymentMethods
)


/**
 * @swagger
 * /paymentMethods/searchPaymentMethod:
 *   get:
 *     tags:
 *       - Payment Methods
 *     summary: Payment method qidirish
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Payment method nomi
 *     responses:
 *       200:
 *         description: Topilgan payment methods
 *       400:
 *         description: Query required
 *       500:
 *         description: Server error
 */
router.get(
	"/searchPaymentMethod",
	PaymentMethodController.searchPaymentMethod
)


/**
 * @swagger
 * /paymentMethods/getPaymentMethodById/{id}:
 *   get:
 *     tags:
 *       - Payment Methods
 *     summary: ID orqali payment method olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Payment Method ID
 *     responses:
 *       200:
 *         description: Payment method data
 *       404:
 *         description: Payment method not found
 *       500:
 *         description: Server error
 */
router.get(
	"/getPaymentMethodById/:id",
	PaymentMethodController.getPaymentMethodById
)


/**
 * @swagger
 * /paymentMethods/updatePaymentMethod/{id}:
 *   put:
 *     tags:
 *       - Payment Methods
 *     summary: Payment method update qilish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Payment Method ID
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
 *         description: Payment method updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Payment method not found
 *       500:
 *         description: Server error
 */
router.put(
	"/updatePaymentMethod/:id",
	PaymentMethodController.updatePaymentMethod
)


/**
 * @swagger
 * /paymentMethods/deletePaymentMethod/{id}:
 *   delete:
 *     tags:
 *       - Payment Methods
 *     summary: Payment method o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Payment Method ID
 *     responses:
 *       200:
 *         description: Payment method deleted
 *       404:
 *         description: Payment method not found
 *       500:
 *         description: Server error
 */
router.delete(
	"/deletePaymentMethod/:id",
	PaymentMethodController.deletePaymentMethod
)

module.exports = router