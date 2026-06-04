const db = require('../models')

const Lang = db.Lang

const {
  createLangValidator,
  updateLangValidator,
} = require('../validation/lang.validation19')

class LangController {
  // CREATE
  async create(req, res) {
    try {
      const { error } = createLangValidator(req.body)

      if (error) {
        return res.status(400).json({
          message: error.details[0].message,
        })
      }

      const lang = await Lang.create(req.body)

      res.status(201).json({
        message: 'Lang created',
        data: lang,
      })
    } catch (error) {
      res.status(500).json({
        message: error.message,
      })
    }
  }

  // GET ALL
  async findAll(req, res) {
    try {
      const langs = await Lang.findAll()

      res.status(200).json({
        data: langs,
      })
    } catch (error) {
      res.status(500).json({
        message: error.message,
      })
    }
  }

  // GET ONE
  async findOne(req, res) {
    try {
      const { id } = req.params

      const lang = await Lang.findByPk(id)

      if (!lang) {
        return res.status(404).json({
          message: 'Lang not found',
        })
      }

      res.status(200).json({
        data: lang,
      })
    } catch (error) {
      res.status(500).json({
        message: error.message,
      })
    }
  }

  // UPDATE
  async update(req, res) {
    try {
      const { error } = updateLangValidator(req.body)

      if (error) {
        return res.status(400).json({
          message: error.details[0].message,
        })
      }

      const { id } = req.params

      const lang = await Lang.findByPk(id)

      if (!lang) {
        return res.status(404).json({
          message: 'Lang not found',
        })
      }

      await lang.update(req.body)

      res.status(200).json({
        message: 'Lang updated',
        data: lang,
      })
    } catch (error) {
      res.status(500).json({
        message: error.message,
      })
    }
  }

  // DELETE
  async delete(req, res) {
    try {
      const { id } = req.params

      const lang = await Lang.findByPk(id)

      if (!lang) {
        return res.status(404).json({
          message: 'Lang not found',
        })
      }

      await lang.destroy()

      res.status(200).json({
        message: 'Lang deleted',
      })
    } catch (error) {
      res.status(500).json({
        message: error.message,
      })
    }
  }
}

module.exports = new LangController()