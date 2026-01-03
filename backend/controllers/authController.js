const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");
const User = require("../models/User"); // ⚠️ name check: User.js

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

exports.googleAuth = async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({ message: "No credential provided" });
    }

    // 1️⃣ Verify Google token
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { email, name, picture, sub } = payload;

    // 2️⃣ Check if user exists
    let user = await User.findOne({ email });

    // 3️⃣ If NOT exists → create PENDING user
    if (!user) {
      user = await User.create({
        name,
        email,
        googleId: sub,
        profileImage: picture,
        phone: "",              // 📱 user will add later
        role: "user",
        status: "pending"       // ⛔ admin approval required
      });
    }

    // 4️⃣ Generate JWT
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
        status: user.status
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_TIMEOUT || "7d" }
    );

    // 5️⃣ Send response
    res.status(200).json({
      success: true,
      message:
        user.status === "approved"
          ? "Login successful"
          : "Login successful. Waiting for admin approval.",
      token,
      user
    });

  } catch (err) {
    console.error("Google Auth Error:", err);
    res.status(500).json({ message: "Google auth failed" });
  }
};
