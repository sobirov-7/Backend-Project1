const { Admin } = require("../models");
const validateAdmin = require("../validation/admin.validation7");

class AdminController {
  // CREATE
  async create(req, res) {
    try {
      const { error, value } = validateAdmin(req.body);

      if (error) {
        return res.status(400).send({
          message: error.details[0].message,
        });
      }

      const admin = await Admin.create(value);

      res.status(201).send(admin);
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }

  // GET ALL
  async getAll(req, res) {
    try {
      const admins = await Admin.findAll();

      res.status(200).send(admins);
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }

  // GET ONE
  async getOne(req, res) {
    try {
      const admin = await Admin.findByPk(req.params.id);

      if (!admin) {
        return res.status(404).send({
          message: "Admin not found",
        });
      }

      res.status(200).send(admin);
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }

  // UPDATE
  async update(req, res) {
    try {
      const { error, value } = validateAdmin(req.body);

      if (error) {
        return res.status(400).send({
          message: error.details[0].message,
        });
      }

      const admin = await Admin.findByPk(req.params.id);

      if (!admin) {
        return res.status(404).send({
          message: "Admin not found",
        });
      }

      await admin.update(value);

      res.status(200).send(admin);
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }

  // DELETE
  async delete(req, res) {
    try {
      const admin = await Admin.findByPk(req.params.id);

      if (!admin) {
        return res.status(404).send({
          message: "Admin not found",
        });
      }

      await admin.destroy();

      res.status(200).send({
        message: "Admin deleted successfully",
      });
    } catch (error) {
      res.status(500).send({
        message: error.message,
      });
    }
  }
}

module.exports = new AdminController();