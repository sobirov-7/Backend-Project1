const Joi = require('joi')

const createRegionValidator = (data) => {
  const schema = Joi.object({
    name: Joi.string().required(),
  })

  return schema.validate(data)
}

const updateRegionValidator = (data) => {
  const schema = Joi.object({
    name: Joi.string(),
  })

  return schema.validate(data)
}

module.exports = {
  createRegionValidator,
  updateRegionValidator,
}