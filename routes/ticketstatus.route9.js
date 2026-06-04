const { Router } = require("express")

const TicketStatusController = require("../controllers/ticketstatus.controller9")

const router = Router()


/**
 * @swagger
 * tags:
 *   - name: TicketStatuses
 *     description: TicketStatus boshqaruvi
 */


/**
 * @swagger
 * /ticketStatuses/createTicketStatus:
 *   post:
 *     summary: Yangi ticketStatus yaratish
 *     tags: [TicketStatuses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Active
 *     responses:
 *       201:
 *         description: TicketStatus yaratildi
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post(
	"/createTicketStatus",
	TicketStatusController.createTicketStatus
)


/**
 * @swagger
 * /ticketStatuses/getTicketStatuses:
 *   get:
 *     tags:
 *       - TicketStatuses
 *     summary: Barcha ticketStatuslarni olish
 *     responses:
 *       200:
 *         description: TicketStatus list
 *       500:
 *         description: Server error
 */
router.get(
	"/getTicketStatuses",
	TicketStatusController.getTicketStatuses
)


/**
 * @swagger
 * /ticketStatuses/getTicketStatusById/{id}:
 *   get:
 *     tags:
 *       - TicketStatuses
 *     summary: ID orqali ticketStatus olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: TicketStatus ID
 *     responses:
 *       200:
 *         description: TicketStatus ma'lumotlari
 *       404:
 *         description: TicketStatus topilmadi
 *       500:
 *         description: Server error
 */
router.get(
	"/getTicketStatusById/:id",
	TicketStatusController.getTicketStatusById
)


/**
 * @swagger
 * /ticketStatuses/updateTicketStatus/{id}:
 *   put:
 *     tags:
 *       - TicketStatuses
 *     summary: TicketStatus yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: TicketStatus ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Inactive
 *     responses:
 *       200:
 *         description: TicketStatus yangilandi
 *       400:
 *         description: Validation error
 *       404:
 *         description: TicketStatus topilmadi
 *       500:
 *         description: Server error
 */
router.put(
	"/updateTicketStatus/:id",
	TicketStatusController.updateTicketStatus
)


/**
 * @swagger
 * /ticketStatuses/deleteTicketStatus/{id}:
 *   delete:
 *     tags:
 *       - TicketStatuses
 *     summary: TicketStatus o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: TicketStatus ID
 *     responses:
 *       200:
 *         description: TicketStatus o‘chirildi
 *       404:
 *         description: TicketStatus topilmadi
 *       500:
 *         description: Server error
 */
router.delete(
	"/deleteTicketStatus/:id",
	TicketStatusController.deleteTicketStatus
)


/**
 * @swagger
 * /ticketStatuses/searchTicketStatus:
 *   get:
 *     tags:
 *       - TicketStatuses
 *     summary: TicketStatus qidirish
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: TicketStatus name
 *     responses:
 *       200:
 *         description: Topilgan ticketStatuslar
 *       400:
 *         description: Query required
 *       500:
 *         description: Server error
 */
router.get(
	"/searchTicketStatus",
	TicketStatusController.searchTicketStatus
)

module.exports = router