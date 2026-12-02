const express = require("express");

const router = express.Router();

const authMiddleware = require("../auth/auth.middleware");

const { getProfile,updateProfile} = require("./user.controller");


// GET USER PROFILE
router.get("/me", authMiddleware,getProfile );


// UPDATE USER PROFILE
router.put("/me",authMiddleware,updateProfile);


module.exports = router;