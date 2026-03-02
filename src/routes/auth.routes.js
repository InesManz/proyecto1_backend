const express = require("express");
const { register, login } = require("../controllers/auth.controller");
const upload = require("../middlewares/upload");

const router = express.Router();

// Registro con imagen en form-data (campo "image").
router.post("/register", upload.single("image"), register);
// Login clasico con email y password.
router.post("/login", login);

module.exports = router;
