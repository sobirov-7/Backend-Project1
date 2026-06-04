const { Router } = require("express")
const controller = require("../controllers/customeraddress.controller11")

const router = Router()

/**
 * @swagger
 * tags:
 *   - name: CustomerAddress
 *     description: Customer address boshqaruvi
 */


/**
 * @swagger
 * /addresses/create:
 *   post:
 *     summary: Yangi address yaratish
 *     tags: [CustomerAddress]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: number
 *                 example: 1
 *               name:
 *                 type: string
 *                 example: Home
 *               region_id:
 *                 type: number
 *                 example: 10
 *               district_id:
 *                 type: number
 *                 example: 5
 *               street:
 *                 type: string
 *                 example: Amir Temur street
 *               house:
 *                 type: string
 *                 example: 12A
 *               flat:
 *                 type: number
 *                 example: 34
 *               location:
 *                 type: string
 *                 example: 41.311081, 69.240562
 *               post_index:
 *                 type: string
 *                 example: 100100
 *               info:
 *                 type: string
 *                 example: Near the park
 *     responses:
 *       201:
 *         description: Address yaratildi
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/create", controller.createCustomerAddress)


/**
 * @swagger
 * /addresses:
 *   get:
 *     summary: Barcha addresslarni olish
 *     tags: [CustomerAddress]
 *     responses:
 *       200:
 *         description: Addresslar ro‘yxati
 *       500:
 *         description: Server error
 */
router.get("/", controller.getCustomerAddresses)


/**
 * @swagger
 * /addresses/{id}:
 *   get:
 *     summary: ID bo‘yicha address olish
 *     tags: [CustomerAddress]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Address ID
 *     responses:
 *       200:
 *         description: Address topildi
 *       404:
 *         description: Topilmadi
 *       500:
 *         description: Server error
 */
router.get("/:id", controller.getCustomerAddressById)


/**
 * @swagger
 * /addresses/{id}:
 *   put:
 *     summary: Address yangilash
 *     tags: [CustomerAddress]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Address ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: number
 *               name:
 *                 type: string
 *               region_id:
 *                 type: number
 *               district_id:
 *                 type: number
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: number
 *               location:
 *                 type: string
 *               post_index:
 *                 type: string
 *               info:
 *                 type: string
 *     responses:
 *       200:
 *         description: Updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */
router.put("/:id", controller.updateCustomerAddress)


/**
 * @swagger
 * /addresses/{id}:
 *   delete:
 *     summary: Address o‘chirish
 *     tags: [CustomerAddress]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Address ID
 *     responses:
 *       200:
 *         description: Deleted successfully
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */
router.delete("/:id", controller.deleteCustomerAddress)


/**
 * @swagger
 * /addresses/search:
 *   get:
 *     summary: Address qidirish
 *     tags: [CustomerAddress]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search text (street or name)
 *     responses:
 *       200:
 *         description: Topilgan addresslar
 *       400:
 *         description: Query required
 *       500:
 *         description: Server error
 */
router.get("/search", controller.searchCustomerAddress)

module.exports = router