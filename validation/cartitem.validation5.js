
const Joi = require("joi");

const cartItemSchema = Joi.object({
  ticket_id: Joi.number().integer().optional(),
  cart_id: Joi.number().integer().optional(),
});

function validateCartItem(data) {
  return cartItemSchema.validate(data);
}

module.exports = validateCartItem;