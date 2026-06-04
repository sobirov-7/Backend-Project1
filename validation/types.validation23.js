const Joi = require('joi')

const createTypesValidator = (data) => {
  const schema = Joi.object({
    name: Joi.string().required(),
  })

  return schema.validate(data)
}

const updateTypesValidator = (data) => {
  const schema = Joi.object({
    name: Joi.string(),
  })

  return schema.validate(data)
}

module.exports = {
  createTypesValidator,
  updateTypesValidator,
}