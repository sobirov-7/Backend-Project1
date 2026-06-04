const { Router } = require('express')
const controller = require('../controllers/region.controller22')

const router = Router()

/**
 * @swagger
 * tags:
 *   - name: Region
 *     description: Region boshqaruvi
 */

/**
 * @swagger
 * /region/createRegion:
 *   post:
 *     summary: Yangi region yaratish
 *     tags: [Region]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Tashkent
 *     responses:
 *       201:
 *         description: Region yaratildi
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/createRegion', controller.create)

/**
 * @swagger
 * /region/getRegions:
 *   get:
 *     tags:
 *       - Region
 *     summary: Barcha regionlarni olish
 *     responses:
 *       200:
 *         description: Region list
 *       500:
 *         description: Server error
 */
router.get('/getRegions', controller.findAll)

/**
 * @swagger
 * /region/getRegionById/{id}:
 *   get:
 *     tags:
 *       - Region
 *     summary: ID orqali region olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Region ID
 *     responses:
 *       200:
 *         description: Region ma'lumotlari
 *       404:
 *         description: Region topilmadi
 *       500:
 *         description: Server error
 */
router.get('/getRegionById/:id', controller.findOne)

/**
 * @swagger
 * /region/updateRegion/{id}:
 *   put:
 *     tags:
 *       - Region
 *     summary: Regionni yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Region ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Samarkand
 *     responses:
 *       200:
 *         description: Region yangilandi
 *       404:
 *         description: Region topilmadi
 *       500:
 *         description: Server error
 */
router.put('/updateRegion/:id', controller.update)

/**
 * @swagger
 * /region/deleteRegion/{id}:
 *   delete:
 *     tags:
 *       - Region
 *     summary: Regionni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Region ID
 *     responses:
 *       200:
 *         description: Region o‘chirildi
 *       404:
 *         description: Region topilmadi
 *       500:
 *         description: Server error
 */
router.delete('/deleteRegion/:id', controller.delete)

module.exports = router