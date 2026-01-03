const express = require("express");
const router = express.Router();
const User = require("../models/User");
const authMiddleware = require("../middleware/auth"); // JWT check

// POST /api/user/phone
// User updates their phone number
router.post("/phone", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id; // JWT se aaya
    const { phone } = req.body;

    if (!phone || phone.length < 10) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid phone number"
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    user.phone = phone;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Phone number saved successfully",
      user
    });
  } catch (err) {
    console.error("Phone update error:", err);
    res.status(500).json({
      success: false,
      message: "Something went wrong"
    });
  }
});

module.exports = router;
