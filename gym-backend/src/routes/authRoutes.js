const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const authMiddleware = require("../middlewares/authMiddleware");

// REGISTER
router.post("/register", authController.register);

// LOGIN
router.post("/login", authController.login);

// PERFIL PROTEGIDO
router.get("/perfil", authMiddleware, (req, res) => {
    res.json({
        message: "Ruta protegida",
        user: req.user
    });
});

module.exports = router;