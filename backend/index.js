// File: index.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Routes
const authRoutes = require("./routes/authRoutes");    // Google login
const adminRoutes = require("./routes/admin.routes");  // Admin approval routes
const userRoutes = require("./routes/user.routes");    // Phone submission & user updates

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

// Routes
app.use("/api/auth", authRoutes);     // /api/auth/google
app.use("/api/admin", adminRoutes);   // /api/admin/pending-users, /approve/:id, /reject/:id
app.use("/api/user", userRoutes);     // /api/user/phone

// Default route
app.get("/", (req, res) => {
  res.send("Server is running!");
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
