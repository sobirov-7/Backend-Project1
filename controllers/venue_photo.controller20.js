const db = require('../models')

const VenuePhoto = db.VenuePhoto

const {
  createVenuePhotoValidator,
  updateVenuePhotoValidator,
} = require('../validation/venue_photo20')

class VenuePhotoController {
  // CREATE
  async create(req, res) {
    try {
      const { error } = createVenuePhotoValidator(req.body)

      if (error) {
        return res.status(400).json({
          message: error.details[0].message,
        })
      }

      const venuePhoto = await VenuePhoto.create(req.body)

      res.status(201).json({
        message: 'Venue photo created',
        data: venuePhoto,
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
      const venuePhotos = await VenuePhoto.findAll()

      res.status(200).json({
        data: venuePhotos,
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

      const venuePhoto = await VenuePhoto.findByPk(req.params.id, {
				include: [
					{ model: db.Venue, as: 'venue' }
				]
			})

      if (!venuePhoto) {
        return res.status(404).json({
          message: 'Venue photo not found',
        })
      }

      res.status(200).json({
        data: venuePhoto,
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
      const { error } = updateVenuePhotoValidator(req.body)

      if (error) {
        return res.status(400).json({
          message: error.details[0].message,
        })
      }

      const { id } = req.params

      const venuePhoto = await VenuePhoto.findByPk(id)

      if (!venuePhoto) {
        return res.status(404).json({
          message: 'Venue photo not found',
        })
      }

      await venuePhoto.update(req.body)

      res.status(200).json({
        message: 'Venue photo updated',
        data: venuePhoto,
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

      const venuePhoto = await VenuePhoto.findByPk(id)

      if (!venuePhoto) {
        return res.status(404).json({
          message: 'Venue photo not found',
        })
      }

      await venuePhoto.destroy()

      res.status(200).json({
        message: 'Venue photo deleted',
      })
    } catch (error) {
      res.status(500).json({
        message: error.message,
      })
    }
  }
}

module.exports = new VenuePhotoController()