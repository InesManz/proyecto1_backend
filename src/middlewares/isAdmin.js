const isAdmin = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Acceso solo para admin" });
  }
  return next();
};

module.exports = isAdmin;
