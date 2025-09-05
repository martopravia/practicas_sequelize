const express = require("express");
const router = express.Router();
const articleController = require("../controllers/articleController");

router.get("/", articleController.index);
router.get("/create", articleController.create);
router.get("/:id", articleController.show);
router.post("/", articleController.store);
router.get("/edit/:id", articleController.edit);
router.post("/edit/:id", articleController.update);
router.delete("/:id", articleController.destroy);

module.exports = router;
