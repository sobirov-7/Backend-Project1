const Joi = require('joi')

exports.createSeatTypeValidator = (data) => {
	return Joi.object({
		name: Joi.string().min(2).max(100).required(),
	}).validate(data)
}

exports.updateSeatTypeValidator = (data) => {
	return Joi.object({
		name: Joi.string().min(2).max(100),
	}).validate(data)
}