const Joi = require('joi')

exports.createLangValidator = (body) => {
  const schema = Joi.object({
    name: Joi.string().required(),
  })

  return schema.validate(body)
}

exports.updateLangValidator = (body) => {
  const schema = Joi.object({
    name: Joi.string(),
  })

  return schema.validate(body)
}