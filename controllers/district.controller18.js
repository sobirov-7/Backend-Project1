const db = require('../models')

const District = db.District

const {
  createDistrictValidator,
  updateDistrictValidator,
} = require('../validation/district.validation18')

class DistrictController {
  // CREATE
  async create(req, res) {
    try {
      const { error } = createDistrictValidator(req.body)

      if (error) {
        return res.status(400).json({
          message: error.details[0].message,
        })
      }

      const district = await District.create(req.body)

      res.status(201).json({
        message: 'District created',
        data: district,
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
      const districts = await District.findAll()

      res.status(200).json({
        data: districts,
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

      const district = await District.findByPk(req.params.id, {
				include: [
					{ model: db.Region, as: 'region' }
				]
			})

      if (!district) {
        return res.status(404).json({
          message: 'District not found',
        })
      }

      res.status(200).json({
        data: district,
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
      const { error } = updateDistrictValidator(req.body)

      if (error) {
        return res.status(400).json({
          message: error.details[0].message,
        })
      }

      const { id } = req.params

      const district = await District.findByPk(id)

      if (!district) {
        return res.status(404).json({
          message: 'District not found',
        })
      }

      await district.update(req.body)

      res.status(200).json({
        message: 'District updated',
        data: district,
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

      const district = await District.findByPk(id)

      if (!district) {
        return res.status(404).json({
          message: 'District not found',
        })
      }

      await district.destroy()

      res.status(200).json({
        message: 'District deleted',
      })
    } catch (error) {
      res.status(500).json({
        message: error.message,
      })
    }
  }
}

module.exports = new DistrictController()