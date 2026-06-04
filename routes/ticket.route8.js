const { Router } = require("express")

const TicketController = require("../controllers/ticket.controller8")

const router = Router()


/**
 * @swagger
 * tags:
 *   - name: Tickets
 *     description: Ticket boshqaruvi
 */


/**
 * @swagger
 * /tickets/createTicket:
 *   post:
 *     summary: Yangi ticket yaratish
 *     tags: [Tickets]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               event_id:
 *                 type: number
 *               seat_id:
 *                 type: number
 *               price:
 *                 type: number
 *               service_fee:
 *                 type: number
 *               status_id:
 *                 type: number
 *               ticket_type:
 *                 type: number
 *     responses:
 *       201:
 *         description: Ticket yaratildi
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post(
	"/createTicket",
	TicketController.createTicket
)


/**
 * @swagger
 * /tickets/getTickets:
 *   get:
 *     tags:
 *       - Tickets
 *     summary: Barcha ticketlarni olish
 *     responses:
 *       200:
 *         description: Ticket list
 *       500:
 *         description: Server error
 */
router.get(
	"/getTickets",
	TicketController.getTickets
)


/**
 * @swagger
 * /tickets/getTicketById/{id}:
 *   get:
 *     tags:
 *       - Tickets
 *     summary: ID orqali ticket olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Ticket ID
 *     responses:
 *       200:
 *         description: Ticket ma'lumotlari
 *       404:
 *         description: Ticket topilmadi
 *       500:
 *         description: Server error
 */
router.get(
	"/getTicketById/:id",
	TicketController.getTicketById
)


/**
 * @swagger
 * /tickets/updateTicket/{id}:
 *   put:
 *     tags:
 *       - Tickets
 *     summary: Ticketni yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Ticket ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               event_id:
 *                 type: number
 *               seat_id:
 *                 type: number
 *               price:
 *                 type: number
 *               service_fee:
 *                 type: number
 *               status_id:
 *                 type: number
 *               ticket_type:
 *                 type: number
 *     responses:
 *       200:
 *         description: Ticket yangilandi
 *       400:
 *         description: Validation error
 *       404:
 *         description: Ticket topilmadi
 *       500:
 *         description: Server error
 */
router.put(
	"/updateTicket/:id",
	TicketController.updateTicket
)


/**
 * @swagger
 * /tickets/deleteTicket/{id}:
 *   delete:
 *     tags:
 *       - Tickets
 *     summary: Ticketni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Ticket ID
 *     responses:
 *       200:
 *         description: Ticket o‘chirildi
 *       404:
 *         description: Ticket topilmadi
 *       500:
 *         description: Server error
 */
router.delete(
	"/deleteTicket/:id",
	TicketController.deleteTicket
)


/**
 * @swagger
 * /tickets/searchTicket:
 *   get:
 *     tags:
 *       - Tickets
 *     summary: Ticket qidirish
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Ticket ID
 *     responses:
 *       200:
 *         description: Topilgan ticketlar
 *       400:
 *         description: Query required
 *       500:
 *         description: Server error
 */
router.get(
	"/searchTicket",
	TicketController.searchTicket
)

module.exports = router