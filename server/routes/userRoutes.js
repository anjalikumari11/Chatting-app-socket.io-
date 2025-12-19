const express = require('express');
const { register, login, UserByEmail, userById } = require('../controller/userController');
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/add", register);
router.post("/login", login);
router.post("/details", authMiddleware, UserByEmail);
router.post("/getByid",authMiddleware,userById);

module.exports = router;
