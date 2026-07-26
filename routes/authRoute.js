let express = require("express");
let router = express.Router();

let authController = require("../controllers/authController");

router.post("/login", authController.login);
router.post("/logout/:id", authController.logout);
router.post("/refreshtoken", authController.refreshToken);

module.exports= router;
