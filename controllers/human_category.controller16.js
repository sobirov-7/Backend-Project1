const db = require('../models')
const HumanCategory = db.HumanCategory

const {
  createHumanCategoryValidator,
  updateHumanCategoryValidator,
} = require('../validation/human_category.validation16')

class HumanCategoryController {
  // CREATE
  async create(req, res) {
    try {
      const { error } = createHumanCategoryValidator(req.body)
      if (error) {
        return res.status(400).json({
          message: error.details[0].message,
        })
      }

      const data = await HumanCategory.create(req.body)

      return res.status(201).json({
        message: 'Human category created',
        data,
      })
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      })
    }
  }

  // GET ALL
  async findAll(req, res) {
    try {
      const data = await HumanCategory.findAll()

      return res.status(200).json({ data })
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      })
    }
  }

  // GET ONE
  async findOne(req, res) {
    try {
      const { id } = req.params

      const data = await HumanCategory.findByPk(id)

      if (!data) {
        return res.status(404).json({
          message: 'Human category not found',
        })
      }

      return res.status(200).json({ data })
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      })
    }
  }

  // UPDATE
  async update(req, res) {
    try {
      const { error } = updateHumanCategoryValidator(req.body)
      if (error) {
        return res.status(400).json({
          message: error.details[0].message,
        })
      }

      const { id } = req.params

      const data = await HumanCategory.findByPk(id)

      if (!data) {
        return res.status(404).json({
          message: 'Human category not found',
        })
      }

      await data.update(req.body)

      return res.status(200).json({
        message: 'Updated successfully',
        data,
      })
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      })
    }
  }

  // DELETE
  async delete(req, res) {
    try {
      const { id } = req.params

      const data = await HumanCategory.findByPk(id)

      if (!data) {
        return res.status(404).json({
          message: 'Human category not found',
        })
      }

      await data.destroy()

      return res.status(200).json({
        message: 'Deleted successfully',
      })
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      })
    }
  }
}

module.exports = new HumanCategoryController()