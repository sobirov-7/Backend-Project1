const { Seat, Venue, Seat_Type } = require("../models");
const validateSeat = require("../validation/seat.validation13");

class SeatController {
  // CREATE
  async create(req, res) {
    try {
      const { error, value } = validateSeat(req.body);

      if (error) {
        return res.status(400).send({
          message: error.details[0].message,
        });
      }

      const seat = await Seat.create(value);

      res.status(201).send(seat);
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }

  // GET ALL
  async getAll(req, res) {
    try {
      const seats = await Seat.findAll();

      res.status(200).send(seats);
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }

  // GET ONE
  async getOne(req, res) {
    try {
      const seat = await Seat.findByPk(req.params.id, {
				include: [
					{ model: Venue, as: 'venue' },
					{ model: Seat_Type, as: 'seat_type' }
				]
			})

      if (!seat) {
        return res.status(404).send({
          message: "Seat not found",
        });
      }

      res.status(200).send(seat);
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }

  // UPDATE
  async update(req, res) {
    try {
      const { error, value } = validateSeat(req.body);

      if (error) {
        return res.status(400).send({
          message: error.details[0].message,
        });
      }

      const seat = await Seat.findByPk(req.params.id);

      if (!seat) {
        return res.status(404).send({
          message: "Seat not found",
        });
      }

      await seat.update(value);

      res.status(200).send(seat);
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }

  // DELETE
  async delete(req, res) {
    try {
      const seat = await Seat.findByPk(req.params.id);

      if (!seat) {
        return res.status(404).send({
          message: "Seat not found",
        });
      }

      await seat.destroy();

      res.status(200).send({
        message: "Seat deleted successfully",
      });
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }
}

module.exports = new SeatController();