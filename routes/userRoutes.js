const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

// router.get("/", (req, res) => {
//   res.send("User route");
// });

router.get("/", userController.index);
router.get("/create", userController.create);
router.get("/:id", userController.show);
router.post("/", userController.store);
router.get("/edit/:id", userController.edit);
router.post("/edit/:id", userController.update);
router.delete("/:id", userController.destroy);

module.exports = router;
