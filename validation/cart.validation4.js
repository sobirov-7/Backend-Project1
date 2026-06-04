const Joi = require("joi");

const cartSchema = Joi.object({
  customer_id: Joi.number().integer().optional(),
  status_id: Joi.number().integer().optional(),
});

function validateCart(data) {
  return cartSchema.validate(data);
}

module.exports = validateCart;