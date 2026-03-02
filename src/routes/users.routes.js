const express = require("express");
const auth = require("../middlewares/auth");
const isAdmin = require("../middlewares/isAdmin");
const upload = require("../middlewares/upload");
const {
  getUsers,
  getUserById,
  updateUser,
  changeUserRole,
  addRelatedItem,
  deleteUser,
} = require("../controllers/users.controller");

const router = express.Router();

router.get("/", auth, isAdmin, getUsers);
router.get("/:id", auth, getUserById);
router.put("/:id", auth, upload.single("image"), updateUser);
router.patch("/:id/role", auth, isAdmin, changeUserRole);
router.patch("/:id/items/:itemId", auth, addRelatedItem);
router.delete("/:id", auth, deleteUser);

module.exports = router;
