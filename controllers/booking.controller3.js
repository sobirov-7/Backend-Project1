const { Op } = require("sequelize")

const {
	Booking3,
	Cart,
	Payment_method,
	Delivery_method,
	Status
} = require("../models")

const ValidateBooking3 = require("../validation/booking.validation3")


// =====================
// CREATE BOOKING
// =====================
exports.createBooking3 = async (req, res) => {
	const { error } = ValidateBooking3(req.body)
	if (error) return res.status(400).send(error.details[0].message)

	const {
		cart_id,
		payment_method_id,
		delivery_method_id,
		status_id
	} = req.body

	try {
		const booking = await Booking3.create({
			cart_id,
			payment_method_id,
			delivery_method_id,
			status_id
		})

		res.status(201).json(booking)

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// GET ALL BOOKINGS
// =====================
exports.getBookings3 = async (req, res) => {
	try {
		const bookings = await Booking3.findAll({
			include: [
				{ model: Cart, as: 'cart' },
				{ model: Payment_method, as: 'payment_method' },
				{ model: Delivery_method, as: 'delivery_method' },
				{ model: Status, as: 'status' }
			]
		})

		res.status(200).json(bookings)

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// GET BOOKING BY ID
// =====================
exports.getBooking3ById = async (req, res) => {
	try {
		const booking = await Booking3.findByPk(req.params.id, {
			include: [
				{ model: Cart, as: 'cart' },
				{ model: Payment_method, as: 'payment_method' },
				{ model: Delivery_method, as: 'delivery_method' },
				{ model: Status, as: 'status' }
			]
		})

		if (!booking) {
			return res.status(404).json({
				message: "Booking not found"
			})
		}

		res.status(200).json(booking)

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// UPDATE BOOKING
// =====================
exports.updateBooking3 = async (req, res) => {
	const { error } = ValidateBooking3(req.body)
	if (error) return res.status(400).send(error.details[0].message)

	try {
		const booking = await Booking3.findByPk(req.params.id)

		if (!booking) {
			return res.status(404).json({
				message: "Booking not found"
			})
		}

		await booking.update(req.body)

		res.status(200).json(booking)

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// DELETE BOOKING
// =====================
exports.deleteBooking3 = async (req, res) => {
	try {
		const booking = await Booking3.findByPk(req.params.id)

		if (!booking) {
			return res.status(404).json({
				message: "Booking not found"
			})
		}

		const deleted = booking.toJSON()

		await booking.destroy()

		res.status(200).json({
			message: "Booking deleted",
			booking: deleted
		})

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// SEARCH BOOKING
// =====================
exports.searchBooking3 = async (req, res) => {
	try {
		const { query } = req.query

		if (!query) {
			return res.status(400).json({
				message: "Search query is required"
			})
		}

		const bookings = await Booking3.findAll({
			where: {
				id: query
			}
		})

		res.status(200).json(bookings)

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}