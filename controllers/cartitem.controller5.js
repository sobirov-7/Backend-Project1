
const { CartItem, Ticket, Cart } = require("../models");
const validateCartItem = require("../validation/cartitem.validation5");

class CartItemController {
  // CREATE
  async create(req, res) {
    try {
      const { error, value } = validateCartItem(req.body);

      if (error) {
        return res.status(400).send({
          message: error.details[0].message,
        });
      }

      const cartItem = await CartItem.create(value);

      res.status(201).send(cartItem);
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }

  // GET ALL
  async getAll(req, res) {
    try {
      const cartItems = await CartItem.findAll();

      res.status(200).send(cartItems);
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }

  // GET ONE
  async getOne(req, res) {
    try {
      const cartItem = await CartItem.findByPk(req.params.id, {
				include: [
					{ model: Ticket, as: 'ticket' },
					{ model: Cart, as: 'cart' }
				]
			})

      if (!cartItem) {
        return res.status(404).send({
          message: "CartItem not found",
        });
      }

      res.status(200).send(cartItem);
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }

  // UPDATE
  async update(req, res) {
    try {
      const { error, value } = validateCartItem(req.body);

      if (error) {
        return res.status(400).send({
          message: error.details[0].message,
        });
      }

      const cartItem = await CartItem.findByPk(req.params.id);

      if (!cartItem) {
        return res.status(404).send({
          message: "CartItem not found",
        });
      }

      await cartItem.update(value);

      res.status(200).send(cartItem);
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }

  // DELETE
  async delete(req, res) {
    try {
      const cartItem = await CartItem.findByPk(req.params.id);

      if (!cartItem) {
        return res.status(404).send({
          message: "CartItem not found",
        });
      }

      await cartItem.destroy();

      res.status(200).send({
        message: "CartItem deleted successfully",
      });
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }
}

module.exports = new CartItemController();