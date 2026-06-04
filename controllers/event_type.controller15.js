const db = require('../models')
const Event_type = db.Event_type

const {
  createEventTypeValidator,
  updateEventTypeValidator,
} = require('../validation/event_type.validation15')

class EventTypeController {
  // CREATE
  async create(req, res) {
    try {
      const { error } = createEventTypeValidator(req.body)
      if (error) {
        return res.status(400).json({
          message: error.details[0].message,
        })
      }

      const data = await Event_type.create(req.body)

      return res.status(201).json({
        message: 'Event type created',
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
      const data = await Event_type.findAll()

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

      const data = await Event_type.findByPk(id)

      if (!data) {
        return res.status(404).json({
          message: 'Event type not found',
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
      const { error } = updateEventTypeValidator(req.body)
      if (error) {
        return res.status(400).json({
          message: error.details[0].message,
        })
      }

      const { id } = req.params

      const data = await Event_type.findByPk(id)

      if (!data) {
        return res.status(404).json({
          message: 'Event type not found',
        })
      }

      await data.update(req.body)

      return res.status(200).json({
        message: 'Event type updated',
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

      const data = await Event_type.findByPk(id)

      if (!data) {
        return res.status(404).json({
          message: 'Event type not found',
        })
      }

      await data.destroy()

      return res.status(200).json({
        message: 'Event type deleted',
      })
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      })
    }
  }
}

module.exports = new EventTypeController()