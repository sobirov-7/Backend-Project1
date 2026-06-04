const { Op } = require("sequelize")
const { Delivery_method } = require("../models")
const ValidateDeliveryMethod = require("../validation/delivery_method.validation2")


// =====================
// CREATE DELIVERY METHOD
// =====================
exports.createDeliveryMethod = async (req, res) => {

	const { error } = ValidateDeliveryMethod(req.body)

	if (error) {
		return res.status(400).send(error.details[0].message)
	}

	try {

		const { name } = req.body

		const existingDeliveryMethod = await Delivery_method.findOne({
			where: { name }
		})

		if (existingDeliveryMethod) {
			return res.status(409).json({
				message: "Bu delivery method mavjud"
			})
		}

		const deliveryMethod = await Delivery_method.create({
			name
		})

		res.status(201).json(deliveryMethod)

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// GET ALL DELIVERY METHODS
// =====================
exports.getDeliveryMethods = async (req, res) => {

	try {

		const deliveryMethods = await Delivery_method.findAll()

		res.status(200).json(deliveryMethods)

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// GET DELIVERY METHOD BY ID
// =====================
exports.getDeliveryMethodById = async (req, res) => {

	try {

		const deliveryMethod = await Delivery_method.findByPk(req.params.id)

		if (!deliveryMethod) {
			return res.status(404).json({
				message: "Delivery method not found"
			})
		}

		res.status(200).json(deliveryMethod)

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// UPDATE DELIVERY METHOD
// =====================
exports.updateDeliveryMethod = async (req, res) => {

	const { error } = ValidateDeliveryMethod(req.body)

	if (error) {
		return res.status(400).send(error.details[0].message)
	}

	try {

		const deliveryMethod = await Delivery_method.findByPk(req.params.id)

		if (!deliveryMethod) {
			return res.status(404).json({
				message: "Delivery method not found"
			})
		}

		await deliveryMethod.update(req.body)

		res.status(200).json(deliveryMethod)

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// DELETE DELIVERY METHOD
// =====================
exports.deleteDeliveryMethod = async (req, res) => {

	try {

		const deliveryMethod = await Delivery_method.findByPk(req.params.id)

		if (!deliveryMethod) {
			return res.status(404).json({
				message: "Delivery method not found"
			})
		}

		const deletedDeliveryMethod = deliveryMethod.toJSON()

		await deliveryMethod.destroy()

		res.status(200).json({
			message: "Delivery method deleted",
			deliveryMethod: deletedDeliveryMethod
		})

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// SEARCH DELIVERY METHOD
// =====================
exports.searchDeliveryMethod = async (req, res) => {

	try {

		const { query } = req.query

		if (!query) {
			return res.status(400).json({
				message: "Search query is required"
			})
		}

		const deliveryMethods = await Delivery_method.findAll({
			where: {
				name: {
					[Op.iLike]: `%${query}%`
				}
			}
		})

		res.status(200).json(deliveryMethods)

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}