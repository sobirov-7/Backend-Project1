const db = require('../models')

const VenueType = db.VenueType

const {
  createVenueTypeValidator,
  updateVenueTypeValidator,
} = require('../validation/venue_type.validation21')

class VenueTypeController {
  // CREATE
  async create(req, res) {
    try {
      const { error } = createVenueTypeValidator(req.body)

      if (error) {
        return res.status(400).json({
          message: error.details[0].message,
        })
      }

      const venueType = await VenueType.create(req.body)

      res.status(201).json({
        message: 'Venue type created',
        data: venueType,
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
      const venueTypes = await VenueType.findAll()

      res.status(200).json({
        data: venueTypes,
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

      const venueType = await VenueType.findByPk(req.params.id, {
				include: [
					{ model: db.Venue, as: 'venue' },
					{ model: db.Types, as: 'types' }
				]
			})

      if (!venueType) {
        return res.status(404).json({
          message: 'Venue type not found',
        })
      }

      res.status(200).json({
        data: venueType,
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
      const { error } = updateVenueTypeValidator(req.body)

      if (error) {
        return res.status(400).json({
          message: error.details[0].message,
        })
      }

      const { id } = req.params

      const venueType = await VenueType.findByPk(id)

      if (!venueType) {
        return res.status(404).json({
          message: 'Venue type not found',
        })
      }

      await venueType.update(req.body)

      res.status(200).json({
        message: 'Venue type updated',
        data: venueType,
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

      const venueType = await VenueType.findByPk(id)

      if (!venueType) {
        return res.status(404).json({
          message: 'Venue type not found',
        })
      }

      await venueType.destroy()

      res.status(200).json({
        message: 'Venue type deleted',
      })
    } catch (error) {
      res.status(500).json({
        message: error.message,
      })
    }
  }
}

module.exports = new VenueTypeController()