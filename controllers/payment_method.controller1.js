const { Op } = require("sequelize")
const { Payment_method } = require("../models")
const ValidatePaymentMethod = require("../validation/payment_method.validation1")


// =====================
// CREATE PAYMENT METHOD
// =====================
exports.createPaymentMethod = async (req, res) => {
	const { error } = ValidatePaymentMethod(req.body)

	if (error) {
		return res.status(400).send(error.details[0].message)
	}

	try {
		const { name } = req.body

		const existingPaymentMethod = await Payment_method.findOne({
			where: { name }
		})

		if (existingPaymentMethod) {
			return res.status(409).json({
				message: "Bu payment method mavjud"
			})
		}

		const paymentMethod = await Payment_method.create({
			name
		})

		res.status(201).json(paymentMethod)

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// GET ALL PAYMENT METHODS
// =====================
exports.getPaymentMethods = async (req, res) => {
	try {

		const paymentMethods = await Payment_method.findAll()

		res.status(200).json(paymentMethods)

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// GET PAYMENT METHOD BY ID
// =====================
exports.getPaymentMethodById = async (req, res) => {
	try {

		const paymentMethod = await Payment_method.findByPk(req.params.id)

		if (!paymentMethod) {
			return res.status(404).json({
				message: "Payment method not found"
			})
		}

		res.status(200).json(paymentMethod)

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// UPDATE PAYMENT METHOD
// =====================
exports.updatePaymentMethod = async (req, res) => {

	const { error } = ValidatePaymentMethod(req.body)

	if (error) {
		return res.status(400).send(error.details[0].message)
	}

	try {

		const paymentMethod = await Payment_method.findByPk(req.params.id)

		if (!paymentMethod) {
			return res.status(404).json({
				message: "Payment method not found"
			})
		}

		await paymentMethod.update(req.body)

		res.status(200).json(paymentMethod)

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// DELETE PAYMENT METHOD
// =====================
exports.deletePaymentMethod = async (req, res) => {
	try {

		const paymentMethod = await Payment_method.findByPk(req.params.id)

		if (!paymentMethod) {
			return res.status(404).json({
				message: "Payment method not found"
			})
		}

		const deletedPaymentMethod = paymentMethod.toJSON()

		await paymentMethod.destroy()

		res.status(200).json({
			message: "Payment method deleted",
			paymentMethod: deletedPaymentMethod
		})

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// SEARCH PAYMENT METHOD
// =====================
exports.searchPaymentMethod = async (req, res) => {
	try {

		const { query } = req.query

		if (!query) {
			return res.status(400).json({
				message: "Search query is required"
			})
		}

		const paymentMethods = await Payment_method.findAll({
			where: {
				name: {
					[Op.iLike]: `%${query}%`
				}
			}
		})

		res.status(200).json(paymentMethods)

	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}