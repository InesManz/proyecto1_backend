// src/app.js
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/users.routes");
const itemRoutes = require("./routes/items.routes");

const app = express();

// Middlewares globales de la API.
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => res.send("OK"));
// Aqui monto los modulos principales por dominio.
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/items", itemRoutes);

// Si no existe la ruta, devuelvo 404.
app.use((req, res) => {
  res.status(404).json({ message: "Ruta no encontrada" });
});

// Manejador de errores final para centralizar respuestas.
app.use((err, _req, res, _next) => {
  const status = err.status || 500;
  res.status(status).json({
    message: err.message || "Error interno del servidor",
  });
});

module.exports = app;
