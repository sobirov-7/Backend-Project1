const db = require('../models')
const Types = db.Types

const {
  createTypesValidator,
  updateTypesValidator,
} = require('../validation/types.validation23')

class TypesController {
  async create(req, res) {
    try {
      const { error } = createTypesValidator(req.body)
      if (error) {
        return res.status(400).json({ message: error.details[0].message })
      }

      const type = await Types.create(req.body)

      res.status(201).json({
        message: 'Type created',
        data: type,
      })
    } catch (err) {
      res.status(500).json({ message: err.message })
    }
  }

  async findAll(req, res) {
    try {
      const types = await Types.findAll()

      res.status(200).json({
        data: types,
      })
    } catch (err) {
      res.status(500).json({ message: err.message })
    }
  }

  async findOne(req, res) {
    try {
      const { id } = req.params

      const type = await Types.findByPk(id)

      if (!type) {
        return res.status(404).json({ message: 'Type not found' })
      }

      res.status(200).json({
        data: type,
      })
    } catch (err) {
      res.status(500).json({ message: err.message })
    }
  }

  async update(req, res) {
    try {
      const { error } = updateTypesValidator(req.body)
      if (error) {
        return res.status(400).json({ message: error.details[0].message })
      }

      const { id } = req.params

      const type = await Types.findByPk(id)
      if (!type) {
        return res.status(404).json({ message: 'Type not found' })
      }

      await type.update(req.body)

      res.status(200).json({
        message: 'Type updated',
        data: type,
      })
    } catch (err) {
      res.status(500).json({ message: err.message })
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params

      const type = await Types.findByPk(id)

      if (!type) {
        return res.status(404).json({ message: 'Type not found' })
      }

      await type.destroy()

      res.status(200).json({
        message: 'Type deleted',
      })
    } catch (err) {
      res.status(500).json({ message: err.message })
    }
  }
}

module.exports = new TypesController()