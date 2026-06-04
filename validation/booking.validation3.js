const Joi = require("joi")

const booking3Schema = Joi.object({

	cart_id: Joi.number().optional(),

	payment_method_id: Joi.number().optional(),

	delivery_method_id: Joi.number().optional(),

	status_id: Joi.number().optional()

})

function ValidateBooking3(data) {
	return booking3Schema.validate(data)
}

module.exports = ValidateBooking3