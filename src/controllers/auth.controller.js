const jwt = require("jsonwebtoken");
const User = require("../models/User");
const JWT_SECRET = process.env.JWT_SECRET || "dev_secret";

const signToken = (user) =>
  jwt.sign({ id: user._id.toString(), role: user.role }, JWT_SECRET, {
    expiresIn: "7d",
  });

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "name, email y password son obligatorios" });
    }
    if (!req.file) {
      return res.status(400).json({ message: "La imagen es obligatoria en el registro" });
    }

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(409).json({ message: "El email ya existe" });

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      role: "user",
      image: { url: req.file.path, public_id: req.file.filename },
    });

    const token = signToken(user);
    return res.status(201).json({ token, user });
  } catch (error) {
    return res.status(500).json({ message: "Error al registrar usuario", error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "email y password son obligatorios" });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(401).json({ message: "Credenciales incorrectas" });

    const ok = await user.comparePassword(password);
    if (!ok) return res.status(401).json({ message: "Credenciales incorrectas" });

    const token = signToken(user);
    return res.json({ token, user });
  } catch (error) {
    return res.status(500).json({ message: "Error al iniciar sesion", error: error.message });
  }
};

module.exports = { register, login };
