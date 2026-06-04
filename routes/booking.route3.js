const { Router } = require("express")

const BookingController3 = require("../controllers/booking.controller3")

const router = Router()


/**
 * @swagger
 * tags:
 *   - name: Booking3
 *     description: Booking boshqaruvi
 */


/**
 * @swagger
 * /booking3/createBooking3:
 *   post:
 *     summary: Yangi booking yaratish
 *     tags: [Booking3]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cart_id:
 *                 type: number
 *               payment_method_id:
 *                 type: number
 *               delivery_method_id:
 *                 type: number
 *               status_id:
 *                 type: number
 *     responses:
 *       201:
 *         description: Booking yaratildi
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post(
	"/createBooking3",
	BookingController3.createBooking3
)


/**
 * @swagger
 * /booking3/getBookings3:
 *   get:
 *     tags:
 *       - Booking3
 *     summary: Barcha bookinglarni olish
 *     responses:
 *       200:
 *         description: Booking list
 *       500:
 *         description: Server error
 */
router.get(
	"/getBookings3",
	BookingController3.getBookings3
)


/**
 * @swagger
 * /booking3/getBooking3ById/{id}:
 *   get:
 *     tags:
 *       - Booking3
 *     summary: ID orqali booking olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Booking ID
 *     responses:
 *       200:
 *         description: Booking ma'lumotlari
 *       404:
 *         description: Booking topilmadi
 *       500:
 *         description: Server error
 */
router.get(
	"/getBooking3ById/:id",
	BookingController3.getBooking3ById
)


/**
 * @swagger
 * /booking3/updateBooking3/{id}:
 *   put:
 *     tags:
 *       - Booking3
 *     summary: Bookingni yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Booking ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cart_id:
 *                 type: number
 *               payment_method_id:
 *                 type: number
 *               delivery_method_id:
 *                 type: number
 *               status_id:
 *                 type: number
 *     responses:
 *       200:
 *         description: Booking yangilandi
 *       400:
 *         description: Validation error
 *       404:
 *         description: Booking topilmadi
 *       500:
 *         description: Server error
 */
router.put(
	"/updateBooking3/:id",
	BookingController3.updateBooking3
)


/**
 * @swagger
 * /booking3/deleteBooking3/{id}:
 *   delete:
 *     tags:
 *       - Booking3
 *     summary: Bookingni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Booking ID
 *     responses:
 *       200:
 *         description: Booking o‘chirildi
 *       404:
 *         description: Booking topilmadi
 *       500:
 *         description: Server error
 */
router.delete(
	"/deleteBooking3/:id",
	BookingController3.deleteBooking3
)


/**
 * @swagger
 * /booking3/searchBooking3:
 *   get:
 *     tags:
 *       - Booking3
 *     summary: Booking qidirish
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Booking ID
 *     responses:
 *       200:
 *         description: Topilgan bookinglar
 *       400:
 *         description: Query required
 *       500:
 *         description: Server error
 */
router.get(
	"/searchBooking3",
	BookingController3.searchBooking3
)

module.exports = router