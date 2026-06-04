const { Op } = require("sequelize")
const { Event, Event_type, HumanCategory, Venue, Lang } = require("../models")
const ValidateEvent = require("../validation/event.validation12")

// =====================
// CREATE EVENT
// =====================
exports.createEvent = async (req, res) => {

	const { error } = ValidateEvent(req.body)
	if (error) return res.status(400).send(error.details[0].message)

	try {

		const event = await Event.create(req.body)

		res.status(200).json(event)

	} catch (error) {
		res.status(500).json({ message: error.message })
	}
}


// =====================
// GET ALL
// =====================
exports.getEvents = async (req, res) => {

	try {

		const events = await Event.findAll()

		res.status(200).json(events)

	} catch (error) {
		res.status(500).json({ message: error.message })
	}
}


// =====================
// GET BY ID
// =====================
exports.getEventById = async (req, res) => {

	try {

		const event = await Event.findByPk(req.params.id, {
				include: [
					{ model: Event_type, as: 'event_type' },
					{ model: HumanCategory, as: 'human_category' },
					{ model: Venue, as: 'venue' },
					{ model: Lang, as: 'lang' }
				]
			})

		if (!event) {
			return res.status(404).json({ message: "Event not found" })
		}

		res.status(200).json(event)

	} catch (error) {
		res.status(500).json({ message: error.message })
	}
}


// =====================
// UPDATE
// =====================
exports.updateEvent = async (req, res) => {

	const { error } = ValidateEvent(req.body)
	if (error) return res.status(400).send(error.details[0].message)

	try {

		const event = await Event.findByPk(req.params.id)

		if (!event) {
			return res.status(404).json({ message: "Event not found" })
		}

		await event.update(req.body)

		res.status(200).json(event)

	} catch (error) {
		res.status(500).json({ message: error.message })
	}
}


// =====================
// DELETE
// =====================
exports.deleteEvent = async (req, res) => {

	try {

		const event = await Event.findByPk(req.params.id)

		if (!event) {
			return res.status(404).json({ message: "Event not found" })
		}

		const deleted = event.toJSON()

		await event.destroy()

		res.status(200).json({
			message: "Event deleted",
			event: deleted
		})

	} catch (error) {
		res.status(500).json({ message: error.message })
	}
}


// =====================
// SEARCH
// =====================
exports.searchEvent = async (req, res) => {

	try {

		const { query } = req.query

		if (!query) {
			return res.status(400).json({ message: "Query required" })
		}

		const events = await Event.findAll({
			where: {
				name: {
					[Op.iLike]: `%${query}%`
				}
			}
		})

		res.status(200).json(events)

	} catch (error) {
		res.status(500).json({ message: error.message })
	}
}