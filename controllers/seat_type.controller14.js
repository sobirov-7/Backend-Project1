const db = require('../models')
const Seat_Type = db.Seat_Type

const {
  createSeatTypeValidator,
  updateSeatTypeValidator,
} = require('../validation/seat_type.validation14')

class SeatTypeController {
  // CREATE
  async create(req, res) {
    try {
      const { error } = createSeatTypeValidator(req.body)
      if (error) {
        return res.status(400).json({
          message: error.details[0].message,
        })
      }

      const seatType = await Seat_Type.create(req.body)

      return res.status(201).json({
        message: 'Seat type created',
        data: seatType,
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
      const seatTypes = await Seat_Type.findAll()

      return res.status(200).json({
        data: seatTypes,
      })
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

      const seatType = await Seat_Type.findByPk(id)

      if (!seatType) {
        return res.status(404).json({
          message: 'Seat type not found',
        })
      }

      return res.status(200).json({
        data: seatType,
      })
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      })
    }
  }

  // UPDATE
  async update(req, res) {
    try {
      const { error } = updateSeatTypeValidator(req.body)
      if (error) {
        return res.status(400).json({
          message: error.details[0].message,
        })
      }

      const { id } = req.params

      const seatType = await Seat_Type.findByPk(id)

      if (!seatType) {
        return res.status(404).json({
          message: 'Seat type not found',
        })
      }

      await seatType.update(req.body)

      return res.status(200).json({
        message: 'Seat type updated',
        data: seatType,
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

      const seatType = await Seat_Type.findByPk(id)

      if (!seatType) {
        return res.status(404).json({
          message: 'Seat type not found',
        })
      }

      await seatType.destroy()

      return res.status(200).json({
        message: 'Seat type deleted',
      })
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      })
    }
  }
}

module.exports = new SeatTypeController()