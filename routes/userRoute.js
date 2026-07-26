let express = require("express");
let router = express.Router();

let userController = require("../controllers/userController");

router.post("/create", userController.create);
module.exports= router;