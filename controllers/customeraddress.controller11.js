const { Op } = require("sequelize")
const { CustomerAddress, Customer } = require("../models")
const ValidateCustomerAddress = require("../validation/customeraddress.validation11")

// =====================
// CREATE
// =====================
exports.createCustomerAddress = async (req, res) => {

  const { error } = ValidateCustomerAddress(req.body)
  if (error) return res.status(400).send(error.details[0].message)

  try {

    const address = await CustomerAddress.create(req.body)

    res.status(201).json(address)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}


// =====================
// GET ALL
// =====================
exports.getCustomerAddresses = async (req, res) => {

  try {

    const data = await CustomerAddress.findAll()

    res.status(200).json(data)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}


// =====================
// GET BY ID
// =====================
exports.getCustomerAddressById = async (req, res) => {

  try {

    const data = await CustomerAddress.findByPk(req.params.id, {
			include: [
				{ model: Customer , as: 'addresses' }
			]
		})

    if (!data) {
      return res.status(404).json({ message: "Not found" })
    }

    res.status(200).json(data)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}


// =====================
// UPDATE
// =====================
exports.updateCustomerAddress = async (req, res) => {

  const { error } = ValidateCustomerAddress(req.body)
  if (error) return res.status(400).send(error.details[0].message)

  try {

    const data = await CustomerAddress.findByPk(req.params.id)

    if (!data) {
      return res.status(404).json({ message: "Not found" })
    }

    await data.update(req.body)

    res.status(200).json(data)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}


// =====================
// DELETE
// =====================
exports.deleteCustomerAddress = async (req, res) => {

  try {

    const data = await CustomerAddress.findByPk(req.params.id)

    if (!data) {
      return res.status(404).json({ message: "Not found" })
    }

    const deleted = data.toJSON()

    await data.destroy()

    res.status(200).json({
      message: "Deleted",
      data: deleted
    })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}


// =====================
// SEARCH
// =====================
exports.searchCustomerAddress = async (req, res) => {

  try {

    const { query } = req.query

    const data = await CustomerAddress.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { street: { [Op.iLike]: `%${query}%` } }
        ]
      }
    })

    res.status(200).json(data)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}