const Joi = require("joi")

const ticketSchema = Joi.object({

	id: Joi.number().optional(),

	event_id: Joi.number().optional(),

	seat_id: Joi.number().optional(),

	price: Joi.number().optional(),

	service_fee: Joi.number().optional(),

	status_id: Joi.number().optional(),

	ticket_type: Joi.number().optional()

})

function ValidateTicket(data) {
	return ticketSchema.validate(data)
}

module.exports = ValidateTicket