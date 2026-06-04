const Joi = require("joi")

const paymentMethodSchema = Joi.object({
	name: Joi.string().min(2).max(100).required(),
	
})

function ValidatePaymentMethod(data) {
	return paymentMethodSchema.validate(data)
}

module.exports = ValidatePaymentMethod