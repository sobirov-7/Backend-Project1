const { Cart, Booking3, Customer } = require("../models")
const validateCart = require("../validation/cart.validation4")

class CartController {
	// CREATE
	async create(req, res) {
		try {
			const { error, value } = validateCart(req.body)

			if (error) {
				return res.status(400).send({
					message: error.details[0].message,
				})
			}

			const cart = await Cart.create(value)

			res.status(201).send(cart)
		} catch (error) {
			res.status(500).send({
				message: error.message,
			})
		}
	}

	// GET ALL
	async getAll(req, res) {
		try {
			const carts = await Cart.findAll()

			res.status(200).send(carts)
		} catch (error) {
			res.status(500).send({
				message: error.message,
			})
		}
	}

	// GET ONE
	async getOne(req, res) {
		try {
			const cart = await Cart.findByPk(req.params.id, {
				include: [
					{ model: Booking3, as: 'booking' },
					{ model: Customer, as: 'customer' }
				]
			})

			if (!cart) {
				return res.status(404).send({
					message: "Cart not found",
				})
			}

			res.status(200).send(cart)
		} catch (error) {
			res.status(500).send({
				message: error.message,
			})
		}
	}

	// UPDATE
	async update(req, res) {
		try {
			const { error, value } = validateCart(req.body)

			if (error) {
				return res.status(400).send({
					message: error.details[0].message,
				})
			}

			const cart = await Cart.findByPk(req.params.id)

			if (!cart) {
				return res.status(404).send({
					message: "Cart not found",
				})
			}

			await cart.update(value)

			res.status(200).send(cart)
		} catch (error) {
			res.status(500).send({
				message: error.message,
			})
		}
	}

	// DELETE
	async delete(req, res) {
		try {
			const cart = await Cart.findByPk(req.params.id)

			if (!cart) {
				return res.status(404).send({
					message: "Cart not found",
				})
			}

			await cart.destroy()

			res.status(200).send({
				message: "Cart deleted successfully",
			})
		} catch (error) {
			res.status(500).send({
				message: error.message,
			})
		}
	}
}

module.exports = new CartController()