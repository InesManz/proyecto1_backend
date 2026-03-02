// src/server.js
const path = require("path");
// Cargo las variables de entorno desde la raiz del proyecto.
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });
const app = require("./app");
const { connectDB } = require("./config/db");

const PORT = process.env.PORT || 3000;

// Primero conecto la base de datos y luego levanto el servidor.
connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server en http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("❌ Error conectando a MongoDB:", err.message);
    process.exit(1);
  });
