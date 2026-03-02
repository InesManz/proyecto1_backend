const express = require("express");
const auth = require("../middlewares/auth");
const isAdmin = require("../middlewares/isAdmin");
const {
  createItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
} = require("../controllers/items.controller");

const router = express.Router();

router.get("/", getItems);
router.get("/:id", getItemById);
router.post("/", auth, isAdmin, createItem);
router.put("/:id", auth, isAdmin, updateItem);
router.delete("/:id", auth, isAdmin, deleteItem);

module.exports = router;
