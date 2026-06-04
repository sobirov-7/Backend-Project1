
const { CustomerCard, Customer } = require("../models");
const validateCustomerCard = require("../validation/customercard.validation6");

class CustomerCardController {
  // CREATE
  async create(req, res) {
    try {
      const { error, value } = validateCustomerCard(req.body);

      if (error) {
        return res.status(400).send({
          message: error.details[0].message,
        });
      }

      const customerCard = await CustomerCard.create(value);

      res.status(201).send(customerCard);
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }

  // GET ALL
  async getAll(req, res) {
    try {
      const customerCards = await CustomerCard.findAll();

      res.status(200).send(customerCards);
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }

  // GET ONE
  async getOne(req, res) {
    try {
      const customerCard = await CustomerCard.findByPk(req.params.id, {
			include: [
				{ model: Customer , as: 'cards' }
			]
		})

      if (!customerCard) {
        return res.status(404).send({
          message: "CustomerCard not found",
        });
      }

      res.status(200).send(customerCard);
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }

  // UPDATE
  async update(req, res) {
    try {
      const { error, value } = validateCustomerCard(req.body);

      if (error) {
        return res.status(400).send({
          message: error.details[0].message,
        });
      }

      const customerCard = await CustomerCard.findByPk(req.params.id);

      if (!customerCard) {
        return res.status(404).send({
          message: "CustomerCard not found",
        });
      }

      await customerCard.update(value);

      res.status(200).send(customerCard);
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }

  // DELETE
  async delete(req, res) {
    try {
      const customerCard = await CustomerCard.findByPk(req.params.id);

      if (!customerCard) {
        return res.status(404).send({
          message: "CustomerCard not found",
        });
      }

      await customerCard.destroy();

      res.status(200).send({
        message: "CustomerCard deleted successfully",
      });
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }
}

module.exports = new CustomerCardController();