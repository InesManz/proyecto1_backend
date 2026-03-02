const Item = require("../models/Item");
const User = require("../models/User");

const createItem = async (req, res) => {
  try {
    const item = await Item.create(req.body);
    return res.status(201).json(item);
  } catch (error) {
    return res.status(400).json({ message: "Error al crear item", error: error.message });
  }
};

const getItems = async (_req, res) => {
  try {
    const items = await Item.find();
    return res.json(items);
  } catch (error) {
    return res.status(500).json({ message: "Error al listar items", error: error.message });
  }
};

const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item no encontrado" });
    return res.json(item);
  } catch (error) {
    return res.status(400).json({ message: "ID no valido", error: error.message });
  }
};

const updateItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ message: "Item no encontrado" });
    return res.json(item);
  } catch (error) {
    return res.status(400).json({ message: "Error al actualizar item", error: error.message });
  }
};

const deleteItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Item no encontrado" });

    await User.updateMany({ relatedItems: item._id }, { $pull: { relatedItems: item._id } });
    return res.json({ message: "Item eliminado" });
  } catch (error) {
    return res.status(400).json({ message: "Error al eliminar item", error: error.message });
  }
};

module.exports = {
  createItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
};
