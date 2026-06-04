const db = require('../models');
const Venue = db.Venue;

const {
  createVenueValidator,
  updateVenueValidator,
} = require('../validation/venue.validation17');

class VenueController {
  // CREATE
  async create(req, res) {
    try {
      const { error } = createVenueValidator(req.body);
      if (error) {
        return res.status(400).json({ message: error.details[0].message });
      }

      const venue = await Venue.create(req.body);

      return res.status(201).json({
        message: 'Venue created',
        data: venue,
      });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  }

  // GET ALL
  async findAll(req, res) {
    try {
      const venues = await Venue.findAll();

      return res.status(200).json({
        data: venues,
      });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  }

  // GET ONE
  async findOne(req, res) {
    try {
      const venue = await Venue.findByPk(req.params.id, {
				include: [
					{ model: db.Region, as: 'region' },
					{ model: db.District, as: 'district' }
				]
			})

      if (!venue) {
        return res.status(404).json({ message: 'Venue not found' });
      }

      return res.status(200).json({ data: venue });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  }

  // UPDATE
  async update(req, res) {
    try {
      const { error } = updateVenueValidator(req.body);
      if (error) {
        return res.status(400).json({ message: error.details[0].message });
      }

      const venue = await Venue.findByPk(req.params.id);

      if (!venue) {
        return res.status(404).json({ message: 'Venue not found' });
      }

      await venue.update(req.body);

      return res.status(200).json({
        message: 'Venue updated',
        data: venue,
      });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  }

  // DELETE
  async delete(req, res) {
    try {
      const venue = await Venue.findByPk(req.params.id);

      if (!venue) {
        return res.status(404).json({ message: 'Venue not found' });
      }

      await venue.destroy();

      return res.status(200).json({
        message: 'Venue deleted',
      });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  }
}

module.exports = new VenueController();