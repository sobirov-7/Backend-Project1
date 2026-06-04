const Joi = require("joi");

const adminSchema = Joi.object({
  name: Joi.string().required(),

  login: Joi.string().required(),

  hashed_password: Joi.string().required(),

  is_active: Joi.boolean().required(),

  is_creator: Joi.boolean().required(),

  hashed_refresh_token: Joi.string().allow(null, ""),
});

function validateAdmin(data) {
  return adminSchema.validate(data);
}

module.exports = validateAdmin;