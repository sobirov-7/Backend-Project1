const Joi = require('joi')

exports.createDistrictValidator = (body) => {
  const schema = Joi.object({
    name: Joi.string().required(),

    region_id: Joi.number().required(),
  })

  return schema.validate(body)
}

exports.updateDistrictValidator = (body) => {
  const schema = Joi.object({
    name: Joi.string(),

    region_id: Joi.number(),
  })

  return schema.validate(body)
}