const { User } = require("../models");

const userController = {
  index: async (req, res) => {
    try {
      const users = await User.findAll({ include: "Articles" });
      return res.json(users);
    } catch (error) {
      console.error("Error en userController.index:", error);
      return res.status(500).json({
        message: "error al realizar consulta",
        error,
      });
    }
  },
  create: async (req, res) => {
    res.send("Aca iria un form");
  },

  store: async (req, res) => {
    try {
      const user = await User.create(req.body);
      return res.status(201).json(user);
    } catch (error) {
      console.log(
        "Ha ocurrido un error del servidor creando el usuario",
        error
      );
      res.status(500).json({ message: "Ha ocurrido un error", error });
    }
  },
  show: async (req, res) => {
    try {
      const user = await User.findByPk(req.params.id);
      return res.status(201).json(user);
    } catch (error) {
      console.log("Se ha producido un error al mostrar el usuario", error);
      return res
        .status(500)
        .json({ message: "Error del servidor trayendo el usuario", error });
    }
  },
  edit: async (req, res) => {
    try {
      const id = req.params.id;
      const user = await User.findByPk(id);
      if (!user) {
        return res
          .status(404)
          .json({ message: "no se encuentra usuario para ese id" });
      }
      return res
        .status(200)
        .json({ message: "Aca iría un form para editar el usuario" });
    } catch (error) {
      console.log("no se pudo mostrar el form", error);
      return res
        .status(500)
        .json({ message: "no se puede mostrar form", error });
    }
  },
  update: async (req, res) => {
    try {
      const id = req.params.id;
      const user = await User.findByPk(id);
      const { firstname, lastname, email, password } = req.body;
      if (!user) {
        return res
          .status(404)
          .json({ message: "no se encuentra usuario para ese id" });
      }
      await user.update({ firstname, lastname, email, password });
      return res.status(200).json(user);
    } catch (error) {
      console.log(
        "Ha ocurrido un error del servidor actualizando el usuario",
        error
      );
      res.status(500).json({ message: "Ha ocurrido un error", error });
    }
  },
  destroy: async (req, res) => {
    try {
      const id = req.params.id;
      const user = await User.findByPk(id);
      if (!user) {
        return res
          .status(404)
          .json({ message: "No se encuentra usuario para ese id" });
      }
      await user.destroy();
      return res.status(200).json({ message: "Usuario eliminado con exito" });
    } catch (error) {
      console.log(
        "Ha ocurrido un error del servidor eliminando el usuario",
        error
      );
      res.status(500).json({ message: "Ha ocurrido un error", error });
    }
  },
};

module.exports = userController;
