const Joi = require('joi')

const createEventTypeValidator = (data) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(100).required(),
  })

  return schema.validate(data)
}

const updateEventTypeValidator = (data) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(100),
  })

  return schema.validate(data)
}

module.exports = {
  createEventTypeValidator,
  updateEventTypeValidator,
}