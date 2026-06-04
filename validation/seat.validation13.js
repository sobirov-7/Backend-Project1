const Joi = require("joi");

const seatSchema = Joi.object({
  sector: Joi.number().integer().optional(),

  row_number: Joi.number().integer().optional(),

  number: Joi.number().integer().optional(),

  venue_id: Joi.number().integer().optional(),

  seat_type_id: Joi.number().integer().optional(),

  location_in_schema: Joi.object({
    type: Joi.string().optional(),

    coordinates: Joi.array().optional(),
  }).optional(),
});

function validateSeat(data) {
  return seatSchema.validate(data);
}

module.exports = validateSeat;