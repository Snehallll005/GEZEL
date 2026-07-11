const express = require("express");

const {
  register,
  login,
  getMe,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Authentication
router.post("/register", register);
router.post("/login", login);

// User
router.get("/me", protect, getMe);

module.exports = router;