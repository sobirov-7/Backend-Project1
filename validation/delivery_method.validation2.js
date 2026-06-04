const Joi = require("joi")

const deliveryMethodSchema = Joi.object({
	name: Joi.string().min(2).max(100).required(),
})

function ValidateDeliveryMethod(data) {
	return deliveryMethodSchema.validate(data)
}

module.exports = ValidateDeliveryMethod