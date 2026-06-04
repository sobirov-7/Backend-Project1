const Joi = require('joi')

exports.createVenuePhotoValidator = (body) => {
  const schema = Joi.object({
    venue_id: Joi.number().required(),

    url: Joi.string().uri().required(),
  })

  return schema.validate(body)
}

exports.updateVenuePhotoValidator = (body) => {
  const schema = Joi.object({
    venue_id: Joi.number(),

    url: Joi.string().uri(),
  })

  return schema.validate(body)
}