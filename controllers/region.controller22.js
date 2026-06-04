const db = require('../models')
const Region = db.Region

const {
  createRegionValidator,
  updateRegionValidator,
} = require('../validation/region.validation22')

class RegionController {
  async create(req, res) {
    try {
      const { error } = createRegionValidator(req.body)
      if (error) {
        return res.status(400).json({ message: error.details[0].message })
      }

      const region = await Region.create(req.body)

      res.status(201).json({
        message: 'Region created',
        data: region,
      })
    } catch (err) {
      res.status(500).json({ message: err.message })
    }
  }

  async findAll(req, res) {
    try {
      const regions = await Region.findAll()

      res.status(200).json({ data: regions })
    } catch (err) {
      res.status(500).json({ message: err.message })
    }
  }

  async findOne(req, res) {
    try {
      const { id } = req.params

      const region = await Region.findByPk(id)

      if (!region) {
        return res.status(404).json({ message: 'Region not found' })
      }

      res.status(200).json({ data: region })
    } catch (err) {
      res.status(500).json({ message: err.message })
    }
  }

  async update(req, res) {
    try {
      const { error } = updateRegionValidator(req.body)
      if (error) {
        return res.status(400).json({ message: error.details[0].message })
      }

      const { id } = req.params

      const region = await Region.findByPk(id)
      if (!region) {
        return res.status(404).json({ message: 'Region not found' })
      }

      await region.update(req.body)

      res.status(200).json({
        message: 'Region updated',
        data: region,
      })
    } catch (err) {
      res.status(500).json({ message: err.message })
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params

      const region = await Region.findByPk(id)
      if (!region) {
        return res.status(404).json({ message: 'Region not found' })
      }

      await region.destroy()

      res.status(200).json({
        message: 'Region deleted',
      })
    } catch (err) {
      res.status(500).json({ message: err.message })
    }
  }
}

module.exports = new RegionController()