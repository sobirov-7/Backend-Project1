const Joi = require("joi")

const ticketStatusSchema = Joi.object({

	id: Joi.number().optional(),

	name: Joi.string().optional()

})

function ValidateTicketStatus(data) {
	return ticketStatusSchema.validate(data)
}

module.exports = ValidateTicketStatus