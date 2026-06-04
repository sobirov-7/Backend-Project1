const { Router } = require("express")
const CustomerController = require("../controllers/customer.controller10")

const router = Router()

/**
 * @swagger
 * tags:
 *   - name: Customers
 *     description: Customer boshqaruvi
 */


/**
 * @swagger
 * /customers/createCustomer:
 *   post:
 *     summary: Yangi customer yaratish
 *     tags: [Customers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: Oybek
 *               last_name:
 *                 type: string
 *                 example: Sobirov
 *               phone:
 *                 type: string
 *                 example: +998901234567
 *               hashed_password:
 *                 type: string
 *                 example: 12345678
 *               email:
 *                 type: string
 *                 example: test@gmail.com
 *               birth_date:
 *                 type: string
 *                 example: 2005-10-15
 *               gender:
 *                 type: number
 *                 example: 1
 *               lang_id:
 *                 type: number
 *                 example: 1
 *               hashed_refresh_token:
 *                 type: string
 *                 example: refresh_token
 *     responses:
 *       201:
 *         description: Customer yaratildi
 *       400:
 *         description: Validation error
 *       409:
 *         description: Customer allaqachon mavjud
 *       500:
 *         description: Server error
 */
router.post("/createCustomer", CustomerController.createCustomer)


/**
 * @swagger
 * /customers/getCustomers:
 *   get:
 *     summary: Barcha customersni olish
 *     tags: [Customers]
 *     responses:
 *       200:
 *         description: Customerlar ro'yxati
 *       500:
 *         description: Server error
 */
router.get("/getCustomers", CustomerController.getCustomers)


/**
 * @swagger
 * /customers/getCustomerById/{id}:
 *   get:
 *     summary: ID orqali customer olish
 *     tags: [Customers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Customer ID
 *     responses:
 *       200:
 *         description: Customer topildi
 *       404:
 *         description: Customer topilmadi
 *       500:
 *         description: Server error
 */
router.get("/getCustomerById/:id", CustomerController.getCustomerById)


/**
 * @swagger
 * /customers/updateCustomer/{id}:
 *   put:
 *     summary: Customer update qilish
 *     tags: [Customers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Customer ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               phone:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *               email:
 *                 type: string
 *               birth_date:
 *                 type: string
 *               gender:
 *                 type: number
 *               lang_id:
 *                 type: number
 *               hashed_refresh_token:
 *                 type: string
 *     responses:
 *       200:
 *         description: Customer updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Customer not found
 *       500:
 *         description: Server error
 */
router.put("/updateCustomer/:id", CustomerController.updateCustomer)


/**
 * @swagger
 * /customers/deleteCustomer/{id}:
 *   delete:
 *     summary: Customer o‘chirish
 *     tags: [Customers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Customer ID
 *     responses:
 *       200:
 *         description: Customer deleted
 *       404:
 *         description: Customer not found
 *       500:
 *         description: Server error
 */
router.delete("/deleteCustomer/:id", CustomerController.deleteCustomer)


/**
 * @swagger
 * /customers/searchCustomer:
 *   get:
 *     summary: Customer qidirish (name yoki email)
 *     tags: [Customers]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search text
 *     responses:
 *       200:
 *         description: Topilgan customerlar
 *       400:
 *         description: Query required
 *       500:
 *         description: Server error
 */
router.get("/searchCustomer", CustomerController.searchCustomer)

module.exports = router