const Joi = require('joi')

exports.createVenueTypeValidator = (body) => {
  const schema = Joi.object({
    venue_id: Joi.number().required(),

    type_id: Joi.number().required(),
  })

  return schema.validate(body)
}

exports.updateVenueTypeValidator = (body) => {
  const schema = Joi.object({
    venue_id: Joi.number(),

    type_id: Joi.number(),
  })

  return schema.validate(body)
}