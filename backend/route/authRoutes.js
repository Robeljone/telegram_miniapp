const express = require("express");
const router = express.Router();
const { telegramAuth, vendorLogin, vendorRegister } = require("../controller/authController");

router.post("/telegram", telegramAuth);
router.post("/vendor-login", vendorLogin);
router.post("/vendor-register", vendorRegister);

module.exports = router;