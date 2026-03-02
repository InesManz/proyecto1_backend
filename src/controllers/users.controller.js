const User = require("../models/User");
const Item = require("../models/Item");
const cloudinary = require("../config/cloudinary");

// Reutilizo esta funcion para permitir acceso al propio usuario o al admin.
const canAccessUser = (requestUser, targetUserId) =>
  requestUser.role === "admin" || requestUser.id === targetUserId;

const getUsers = async (_req, res) => {
  try {
    // Solo lo usa admin desde ruta protegida.
    const users = await User.find().populate("relatedItems");
    return res.json(users);
  } catch (error) {
    return res.status(500).json({ message: "Error al listar usuarios", error: error.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const targetUserId = req.params.id;
    if (!canAccessUser(req.user, targetUserId)) {
      return res.status(403).json({ message: "No autorizado" });
    }

    const user = await User.findById(targetUserId).populate("relatedItems");
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });
    return res.json(user);
  } catch (error) {
    return res.status(400).json({ message: "ID no valido", error: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const targetUserId = req.params.id;
    if (!canAccessUser(req.user, targetUserId)) {
      return res.status(403).json({ message: "No autorizado" });
    }

    const { name, email, password, role } = req.body;
    // El rol lo separo en otro endpoint para controlarlo mejor.
    if (role) return res.status(403).json({ message: "El rol se cambia en endpoint de admin" });

    const user = await User.findById(targetUserId);
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

    if (name) user.name = name;
    if (email) user.email = email.toLowerCase();
    if (password) user.password = password;
    if (req.file) {
      // Si subo nueva imagen, borro la anterior en Cloudinary para no dejar basura.
      if (user.image?.public_id) await cloudinary.uploader.destroy(user.image.public_id);
      user.image = { url: req.file.path, public_id: req.file.filename };
    }

    await user.save();
    return res.json(user);
  } catch (error) {
    return res.status(400).json({ message: "Error al actualizar usuario", error: error.message });
  }
};

const changeUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!["admin", "user"].includes(role)) {
      return res.status(400).json({ message: "Role debe ser admin o user" });
    }

    const user = await User.findByIdAndUpdate(id, { role }, { new: true, runValidators: true });
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });
    return res.json(user);
  } catch (error) {
    return res.status(400).json({ message: "Error al cambiar rol", error: error.message });
  }
};

const addRelatedItem = async (req, res) => {
  try {
    const { id, itemId } = req.params;
    if (!canAccessUser(req.user, id)) {
      return res.status(403).json({ message: "No autorizado" });
    }

    const item = await Item.findById(itemId);
    if (!item) return res.status(404).json({ message: "Item no encontrado" });

    // Uso $addToSet para no duplicar items relacionados.
    const user = await User.findByIdAndUpdate(
      id,
      { $addToSet: { relatedItems: itemId } },
      { new: true }
    ).populate("relatedItems");

    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });
    return res.json(user);
  } catch (error) {
    return res.status(400).json({ message: "Error al asociar item", error: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const targetUserId = req.params.id;
    if (!canAccessUser(req.user, targetUserId)) {
      return res.status(403).json({ message: "No autorizado para eliminar este usuario" });
    }

    const user = await User.findByIdAndDelete(targetUserId);
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

    // Al borrar el usuario tambien limpio su imagen en Cloudinary.
    if (user.image?.public_id) await cloudinary.uploader.destroy(user.image.public_id);
    return res.json({ message: "Usuario eliminado" });
  } catch (error) {
    return res.status(400).json({ message: "Error al eliminar usuario", error: error.message });
  }
};

module.exports = {
  getUsers,
  getUserById,
  updateUser,
  changeUserRole,
  addRelatedItem,
  deleteUser,
};
