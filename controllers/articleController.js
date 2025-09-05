const { Article } = require("../models");

const articleController = {
  index: async (req, res) => {
    const articles = await Article.findAll();
    return res.status(200).json(articles);
  },

  create: async (req, res) => {
    return res.send("Aca va un form para crear articulo");
  },

  show: async (req, res) => {
    try {
      const article = await Article.findByPk(req.params.id);
      return res.status(200).json(article);
    } catch (error) {
      console.log("Error del server");
      return res.status(500).json({ message: "Error del server", error });
    }
  },
  store: async (req, res) => {
    try {
      const article = await Article.create(req.body);
      return res.status(201).json(article);
    } catch (error) {
      console.log("Error del server");
      return res.status(500).json({ message: "Error del server", error });
    }
  },
  edit: async (req, res) => {
    try {
      const article = await Article.findByPk(req.params.id);
      if (!article) {
        return res
          .status(404)
          .json({ message: "No se encuentra articulo para ese id" });
      }
      return res.status(200).json({ message: "Aca iria un form para editar" });
    } catch (error) {
      console.log("Error del servidor agregando", error);
      return res.status(500).json({ message: "error agregando", error });
    }
  },
  update: async (req, res) => {
    try {
      const { id } = req.params;
      const article = await Article.findByPk(id);
      if (!article) {
        return res
          .status(404)
          .json({ message: "no se encuentra articulo para ese id" });
      }
      await article.update(req.body);
      return res.status(200).json(article);
    } catch (error) {
      console.log("Error del servidor actualizando", error);
      return res.status(500).json({ message: "error actualizando", error });
    }
  },
  destroy: async (req, res) => {
    try {
      const id = req.params.id;
      const article = await Article.findByPk(id);
      if (!article) {
        return res
          .status(404)
          .json({ message: "No se encuentra articulo para ese id" });
      }
      await article.destroy();
      return res
        .status(200)
        .json({ message: "Articulo borrado correctamente" });
    } catch (error) {
      console.log("Error del server", error);
      return res.status(500).json({ message: "Error del server", error });
    }
  },
};

module.exports = articleController;
