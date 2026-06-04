const { Router } = require("express")
const controller = require("../controllers/event.controller12")

const router = Router()

/**
 * @swagger
 * tags:
 *   - name: Events
 *     description: Event boshqaruvi (CRUD + search)
 */


/**
 * @swagger
 * /events/create:
 *   post:
 *     summary: Yangi event yaratish
 *     tags: [Events]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               photo:
 *                 type: string
 *               start_date:
 *                 type: string
 *                 example: 2026-06-01
 *               start_time:
 *                 type: string
 *                 example: 18:00:00
 *               finish_date:
 *                 type: string
 *                 example: 2026-06-01
 *               finish_time:
 *                 type: string
 *                 example: 22:00:00
 *               info:
 *                 type: string
 *                 example: Big music concert
 *               event_type_id:
 *                 type: number
 *                 example: 1
 *               human_category_id:
 *                 type: number
 *                 example: 2
 *               venue_id:
 *                 type: number
 *                 example: 3
 *               lang_id:
 *                 type: number
 *                 example: 1
 *               release_date:
 *                 type: string
 *                 example: 2026-05-01
 *     responses:
 *       201:
 *         description: Event yaratildi
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/create", controller.createEvent)


/**
 * @swagger
 * /events:
 *   get:
 *     summary: Barcha eventlarni olish
 *     tags: [Events]
 *     responses:
 *       200:
 *         description: Eventlar ro'yxati
 *       500:
 *         description: Server error
 */
router.get("/", controller.getEvents)


/**
 * @swagger
 * /events/{id}:
 *   get:
 *     summary: ID orqali event olish
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Event ID
 *     responses:
 *       200:
 *         description: Event topildi
 *       404:
 *         description: Event topilmadi
 *       500:
 *         description: Server error
 */
router.get("/:id", controller.getEventById)


/**
 * @swagger
 * /events/{id}:
 *   put:
 *     summary: Event update qilish
 *     tags: [Events]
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
 *               photo:
 *                 type: string
 *               start_date:
 *                 type: string
 *               start_time:
 *                 type: string
 *               finish_date:
 *                 type: string
 *               finish_time:
 *                 type: string
 *               info:
 *                 type: string
 *               event_type_id:
 *                 type: number
 *               human_category_id:
 *                 type: number
 *               venue_id:
 *                 type: number
 *               lang_id:
 *                 type: number
 *               release_date:
 *                 type: string
 *     responses:
 *       200:
 *         description: Event updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */
router.put("/:id", controller.updateEvent)


/**
 * @swagger
 * /events/{id}:
 *   delete:
 *     summary: Event delete qilish
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Event deleted
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */
router.delete("/:id", controller.deleteEvent)


/**
 * @swagger
 * /events/search:
 *   get:
 *     summary: Event qidirish (name bo‘yicha)
 *     tags: [Events]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Event nomi
 *     responses:
 *       200:
 *         description: Topilgan eventlar
 *       400:
 *         description: Query required
 *       500:
 *         description: Server error
 */
router.get("/search", controller.searchEvent)

module.exports = router