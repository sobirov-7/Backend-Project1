const { Op } = require("sequelize")

const {
	Status,
	Ticket
} = require("../models")

const ValidateTicketStatus = require("../validation/ticketstatus.validation9")


// =====================
// CREATE STATUS
// =====================
exports.createTicketStatus = async (req, res) => {

	const { error } = ValidateTicketStatus(req.body)

	if (error) {
		return res.status(400).json({
			message: error.details[0].message
		})
	}

	try {

		const { name } = req.body

		const ticketStatus = await Status.create({
			name
		})

		res.status(201).json(ticketStatus)

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// GET ALL STATUS
// =====================
exports.getTicketStatuses = async (req, res) => {

	try {

		const ticketStatuses = await Status.findAll({
			include: [
				{
					model: Ticket,
					as: 'ticket'
				}
			]
		})

		res.status(200).json(ticketStatuses)

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// GET STATUS BY ID
// =====================
exports.getTicketStatusById = async (req, res) => {

	try {

		const ticketStatus = await Status.findByPk(req.params.id, {
			include: [
				{
					model: Ticket,
					as: 'ticket'
				}
			]
		})

		if (!ticketStatus) {
			return res.status(404).json({
				message: "TicketStatus not found"
			})
		}

		res.status(200).json(ticketStatus)

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// UPDATE STATUS
// =====================
exports.updateTicketStatus = async (req, res) => {

	const { error } = ValidateTicketStatus(req.body)

	if (error) {
		return res.status(400).json({
			message: error.details[0].message
		})
	}

	try {

		const ticketStatus = await Status.findByPk(req.params.id)

		if (!ticketStatus) {
			return res.status(404).json({
				message: "TicketStatus not found"
			})
		}

		await ticketStatus.update(req.body)

		res.status(200).json(ticketStatus)

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// DELETE STATUS
// =====================
exports.deleteTicketStatus = async (req, res) => {

	try {

		const ticketStatus = await Status.findByPk(req.params.id)

		if (!ticketStatus) {
			return res.status(404).json({
				message: "TicketStatus not found"
			})
		}

		const deletedTicketStatus = ticketStatus.toJSON()

		await ticketStatus.destroy()

		res.status(200).json({
			message: "TicketStatus deleted",
			ticketStatus: deletedTicketStatus
		})

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// SEARCH STATUS
// =====================
exports.searchTicketStatus = async (req, res) => {

	try {

		const { query } = req.query

		if (!query) {
			return res.status(400).json({
				message: "Search query is required"
			})
		}

		const ticketStatuses = await Status.findAll({
			where: {
				name: {
					[Op.iLike]: `%${query}%`
				}
			}
		})

		res.status(200).json(ticketStatuses)

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}