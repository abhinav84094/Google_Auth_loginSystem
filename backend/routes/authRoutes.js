// File: routes/auth.js
const express = require("express");
const router = express.Router();
const { googleAuth } = require("../controllers/authController");

// @route   POST /api/auth/google
// @desc    Handle Google OAuth login
// @access  Public
router.post("/google", googleAuth);

module.exports = router;
