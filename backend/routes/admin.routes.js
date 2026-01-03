const express = require("express");
const router = express.Router();
const User = require("../models/User");
const authMiddleware = require("../middleware/auth");
const isAdmin = require("../middleware/isAdmin"); // check if role=admin

// 1️⃣ Get all pending users
router.get(
  "/pending-users",
  authMiddleware,
  isAdmin,
  async (req, res) => {
    try {
      const users = await User.find({ status: "pending" }).select(
        "name email phone status role"
      );
      res.status(200).json({ success: true, users });
    } catch (err) {
      console.error("Get pending users error:", err);
      res.status(500).json({
        success: false,
        message: "Something went wrong"
      });
    }
  }
);

// 2️⃣ Approve a user
router.put(
  "/approve/:id",
  authMiddleware,
  isAdmin,
  async (req, res) => {
    try {
      const user = await User.findById(req.params.id);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found"
        });
      }

      user.status = "approved";
      await user.save();

      res.status(200).json({
        success: true,
        message: "User approved successfully",
        user
      });
    } catch (err) {
      console.error("Approve user error:", err);
      res.status(500).json({
        success: false,
        message: "Something went wrong"
      });
    }
  }
);

// 3️⃣ Reject a user
router.put(
  "/reject/:id",
  authMiddleware,
  isAdmin,
  async (req, res) => {
    try {
      const user = await User.findById(req.params.id);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found"
        });
      }

      user.status = "rejected";
      await user.save();

      res.status(200).json({
        success: true,
        message: "User rejected",
        user
      });
    } catch (err) {
      console.error("Reject user error:", err);
      res.status(500).json({
        success: false,
        message: "Something went wrong"
      });
    }
  }
);

module.exports = router;
