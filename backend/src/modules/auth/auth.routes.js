
const express = require("express");

const router = express.Router();

const { signup , login , logout } = require("./auth.controller");
const{ validateSignup , validateLogin} = require("./auth.validator");

const authMiddleware = require("./auth.middleware");

router.post("/signup", validateSignup, signup);
router.post("/login" , validateLogin , login);
router.post("/logout", authMiddleware , logout);


module.exports = router;
