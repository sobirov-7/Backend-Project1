
const Joi = require("joi")

const customerCardSchema = Joi.object({
	customer_id: Joi.number().integer().optional(),

	name: Joi.string().required(),

	phone: Joi.string().required(),

	number: Joi.string().required(),

	year: Joi.string().required(),

	month: Joi.string().required(),

	is_active: Joi.boolean().required(),

	is_main: Joi.boolean().required(),
})

function validateCustomerCard(data) {
	return customerCardSchema.validate(data)
}

module.exports = validateCustomerCard