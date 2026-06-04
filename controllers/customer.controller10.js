const { Op } = require("sequelize")

const {
	Customer
} = require("../models")

const ValidateCustomer = require("../validation/customer.validation10")


// =====================
// CREATE CUSTOMER
// =====================
exports.createCustomer = async (req, res) => {

	const { error } = ValidateCustomer(req.body)

	if (error) {
		return res.status(400).send(error.details[0].message)
	}

	const {
		first_name,
		last_name,
		phone,
		hashed_password,
		email,
		birth_date,
		gender,
		lang_id,
		hashed_refresh_token
	} = req.body

	try {

		const existingCustomer = await Customer.findOne({
			where: {
				email
			}
		})

		if (existingCustomer) {
			return res.status(409).json({
				message: "Customer already exists"
			})
		}

		const customer = await Customer.create({
			first_name,
			last_name,
			phone,
			hashed_password,
			email,
			birth_date,
			gender,
			lang_id,
			hashed_refresh_token
		})

		res.status(201).json(customer)

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// GET ALL CUSTOMERS
// =====================
exports.getCustomers = async (req, res) => {

	try {

		const customers = await Customer.findAll()

		res.status(200).json(customers)

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// GET CUSTOMER BY ID
// =====================
exports.getCustomerById = async (req, res) => {

	try {

		const customer = await Customer.findByPk(req.params.id)

		if (!customer) {
			return res.status(404).json({
				message: "Customer not found"
			})
		}

		res.status(200).json(customer)

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// UPDATE CUSTOMER
// =====================
exports.updateCustomer = async (req, res) => {

	const { error } = ValidateCustomer(req.body)

	if (error) {
		return res.status(400).send(error.details[0].message)
	}

	try {

		const customer = await Customer.findByPk(req.params.id)

		if (!customer) {
			return res.status(404).json({
				message: "Customer not found"
			})
		}

		await customer.update(req.body)

		res.status(200).json(customer)

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// DELETE CUSTOMER
// =====================
exports.deleteCustomer = async (req, res) => {

	try {

		const customer = await Customer.findByPk(req.params.id)

		if (!customer) {
			return res.status(404).json({
				message: "Customer not found"
			})
		}

		const deletedCustomer = customer.toJSON()

		await customer.destroy()

		res.status(200).json({
			message: "Customer deleted",
			customer: deletedCustomer
		})

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}


// =====================
// SEARCH CUSTOMER
// =====================
exports.searchCustomer = async (req, res) => {

	try {

		const { query } = req.query

		if (!query) {
			return res.status(400).json({
				message: "Search query is required"
			})
		}

		const customers = await Customer.findAll({
			where: {
				[Op.or]: [
					{
						first_name: {
							[Op.iLike]: `%${query}%`
						}
					},
					{
						last_name: {
							[Op.iLike]: `%${query}%`
						}
					},
					{
						email: {
							[Op.iLike]: `%${query}%`
						}
					}
				]
			}
		})

		res.status(200).json(customers)

	} catch (error) {

		res.status(500).json({
			message: error.message
		})
	}
}