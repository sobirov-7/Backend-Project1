const Joi = require("joi")

const customerSchema = Joi.object({

	id: Joi.number().optional(),

	first_name: Joi.string().optional(),

	last_name: Joi.string().optional(),

	phone: Joi.string().optional(),

	hashed_password: Joi.string().optional(),

	email: Joi.string().optional(),

	birth_date: Joi.date().optional(),

	gender: Joi.number().optional(),

	lang_id: Joi.number().optional(),

	hashed_refresh_token: Joi.string().optional()

})

function ValidateCustomer(data) {
	return customerSchema.validate(data)
}

module.exports = ValidateCustomer