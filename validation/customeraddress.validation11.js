const Joi = require("joi")

const schema = Joi.object({

  id: Joi.number().optional(),

  customer_id: Joi.number().optional(),

  name: Joi.string().optional(),

  region_id: Joi.number().optional(),

  district_id: Joi.number().optional(),

  street: Joi.string().optional(),

  house: Joi.string().optional(),

  flat: Joi.number().optional(),

  location: Joi.string().optional(),

  post_index: Joi.string().optional(),

  info: Joi.string().optional()

})

function ValidateCustomerAddress(data) {
  return schema.validate(data)
}

module.exports = ValidateCustomerAddress