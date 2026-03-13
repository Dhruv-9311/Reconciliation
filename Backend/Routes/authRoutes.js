const express = require("express");
const router = express.Router();

const { signupUser, loginUser } = require("../Controller/userController");

router.post("/signup", signupUser);
router.post("/login", loginUser);

module.exports = router;