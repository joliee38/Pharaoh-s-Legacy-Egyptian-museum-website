
const express = require("express");
const router = express.Router();

const { register, login, logout } = require("../controllers/authControllers");
const { protect } = require("../middleware/authMiddleware");

router.post("/register", register);
router.post("/login", login);
router.post("/logout", protect, logout);

// Protected route
router.get("/me", protect, (req, res) => {
  res.json({
    success: true,
    message: "User authenticated successfully",
    user: req.user
  });
});

module.exports = router;
