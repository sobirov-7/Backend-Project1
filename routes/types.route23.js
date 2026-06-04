const { Router } = require('express')
const controller = require('../controllers/types.controller23')

const router = Router()

/**
 * @swagger
 * tags:
 *   - name: Types
 *     description: Types boshqaruvi
 */

/**
 * @swagger
 * /types/createType:
 *   post:
 *     summary: Yangi type yaratish
 *     tags: [Types]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: VIP
 *     responses:
 *       201:
 *         description: Type yaratildi
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/createType', controller.create)

/**
 * @swagger
 * /types/getTypes:
 *   get:
 *     tags:
 *       - Types
 *     summary: Barcha typeslarni olish
 *     responses:
 *       200:
 *         description: Types list
 */
router.get('/getTypes', controller.findAll)

/**
 * @swagger
 * /types/getTypeById/{id}:
 *   get:
 *     tags:
 *       - Types
 *     summary: ID orqali type olish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Type topildi
 *       404:
 *         description: Not found
 */
router.get('/getTypeById/:id', controller.findOne)

/**
 * @swagger
 * /types/updateType/{id}:
 *   put:
 *     tags:
 *       - Types
 *     summary: Type yangilash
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
 *               name:
 *                 type: string
 *                 example: Premium
 *     responses:
 *       200:
 *         description: Updated
 *       404:
 *         description: Not found
 */
router.put('/updateType/:id', controller.update)

/**
 * @swagger
 * /types/deleteType/{id}:
 *   delete:
 *     tags:
 *       - Types
 *     summary: Type o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Deleted
 *       404:
 *         description: Not found
 */
router.delete('/deleteType/:id', controller.delete)

module.exports = router