const Joi = require('joi')

const createHumanCategoryValidator = (data) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(100).required(),
    start_age: Joi.number().integer().min(0).required(),
    finish_age: Joi.number().integer().min(0).required(),
    gender: Joi.string().valid('male', 'female').required(),
  })

  return schema.validate(data)
}

const updateHumanCategoryValidator = (data) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(100),
    start_age: Joi.number().integer().min(0),
    finish_age: Joi.number().integer().min(0),
    gender: Joi.string().valid('male', 'female'),
  })

  return schema.validate(data)
}

module.exports = {
  createHumanCategoryValidator,
  updateHumanCategoryValidator,
}