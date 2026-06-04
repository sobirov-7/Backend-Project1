const Joi = require("joi")

const eventSchema = Joi.object({

	id: Joi.number().optional(),

	name: Joi.string().optional(),

	photo: Joi.string().optional(),

	start_date: Joi.date().optional(),

	start_time: Joi.string().optional(),

	finish_date: Joi.date().optional(),

	finish_time: Joi.string().optional(),

	info: Joi.string().optional(),

	event_type_id: Joi.number().optional(),

	human_category_id: Joi.number().optional(),

	venue_id: Joi.number().optional(),

	lang_id: Joi.number().optional(),

	release_date: Joi.date().optional()

})

function ValidateEvent(data) {
	return eventSchema.validate(data)
}

module.exports = ValidateEvent