const path = require("path");
// En la seed tambien cargo .env manualmente.
require("dotenv").config({ path: path.resolve(__dirname, "../../.env") });
const mongoose = require("mongoose");
const { connectDB } = require("../config/db");
const Item = require("../models/Item");

const items = [
  { name: "Item A", description: "Primer item de ejemplo", category: "general", price: 9.99 },
  { name: "Item B", description: "Segundo item de ejemplo", category: "general", price: 19.5 },
  { name: "Item C", description: "Tercer item de ejemplo", category: "tech", price: 199 },
  { name: "Item D", description: "Cuarto item de ejemplo", category: "home", price: 45 },
];

const seed = async () => {
  try {
    await connectDB();
    // Limpio y vuelvo a insertar para tener datos consistentes en cada ejecucion.
    await Item.deleteMany({});
    await Item.insertMany(items);
    console.log("Seed completada: items insertados");
  } catch (error) {
    console.error("Error en seed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seed();
