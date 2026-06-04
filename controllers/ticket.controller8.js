const { Op } = require("sequelize")

const {
	Ticket,
	Event,
	Seat,
	Status
} = require("../models")

const ValidateTicket = require("../validation/ticket.validation8")


// =====================
// CREATE TICKET
// =====================
exports.createTicket = async (req, res) => {

	const { error } = ValidateTicket(req.body)

	if (error) {
		return res.status(400).send(error.details[0].message)
	}

	const {
		event_id,
		seat_id,
		price,
		service_fee,
		status_id,
		ticket_type
	} = req.body

	try {

		const ticket = await Ticket.create({
			event_id,
			seat_id,
			price,
			service_fee,
			status_id,
			ticket_type
		})

		res.status(201).json(ticket)

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// GET ALL TICKETS
// =====================
exports.getTickets = async (req, res) => {

	try {

		const tickets = await Ticket.findAll({
			include: [
				{
					model: Event,
					as: 'event'
				},
				{
					model: Seat,
					as: 'seat'
				},
				{
					model: Status,
					as: 'status'
				}
			]
		})

		res.status(200).json(tickets)

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// GET TICKET BY ID
// =====================
exports.getTicketById = async (req, res) => {

	try {

		const ticket = await Ticket.findByPk(req.params.id, {
			include: [
				{
					model: Event,
					as: 'event'
				},
				{
					model: Seat,
					as: 'seat'
				},
				{
					model: Status,
					as: 'status'
				}
			]
		})

		if (!ticket) {
			return res.status(404).json({
				message: "Ticket not found"
			})
		}

		res.status(200).json(ticket)

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// UPDATE TICKET
// =====================
exports.updateTicket = async (req, res) => {

	const { error } = ValidateTicket(req.body)

	if (error) {
		return res.status(400).send(error.details[0].message)
	}

	try {

		const ticket = await Ticket.findByPk(req.params.id)

		if (!ticket) {
			return res.status(404).json({
				message: "Ticket not found"
			})
		}

		await ticket.update(req.body)

		res.status(200).json(ticket)

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// DELETE TICKET
// =====================
exports.deleteTicket = async (req, res) => {

	try {

		const ticket = await Ticket.findByPk(req.params.id)

		if (!ticket) {
			return res.status(404).json({
				message: "Ticket not found"
			})
		}

		const deletedTicket = ticket.toJSON()

		await ticket.destroy()

		res.status(200).json({
			message: "Ticket deleted",
			ticket: deletedTicket
		})

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// SEARCH TICKET
// =====================
exports.searchTicket = async (req, res) => {

	try {

		const { query } = req.query

		if (!query) {
			return res.status(400).json({
				message: "Search query is required"
			})
		}

		const tickets = await Ticket.findAll({
			where: {
				id: {
					[Op.eq]: query
				}
			}
		})

		res.status(200).json(tickets)

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}