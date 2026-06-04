const Joi = require('joi');

exports.createVenueValidator = (data) => {
  const schema = Joi.object({
    name: Joi.string().required(),
    address: Joi.string().required(),
    location: Joi.string().optional(),
    site: Joi.string().uri().optional(),
    phone: Joi.string().optional(),
    schema: Joi.object({
      type: Joi.string().valid('Point').required(),
      coordinates: Joi.array().items(Joi.number()).length(2),
    }).optional(),
    region_id: Joi.number().optional(),
    district_id: Joi.number().optional(),
  });

  return schema.validate(data);
};

exports.updateVenueValidator = (data) => {
  const schema = Joi.object({
    name: Joi.string(),
    address: Joi.string(),
    location: Joi.string(),
    site: Joi.string().uri(),
    phone: Joi.string(),
    schema: Joi.object({
      type: Joi.string().valid('Point'),
      coordinates: Joi.array().items(Joi.number()).length(2),
    }),
    region_id: Joi.number(),
    district_id: Joi.number(),
  });

  return schema.validate(data);
};