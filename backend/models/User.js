const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true,
      unique: true
    },

    googleId: {
      type: String,
      required: true,
      sparse: true
    },

    profileImage: {
      type: String,
      default: ""
    },

    // Phone number for admin approval
    phone: {
      type: String,
      default: ""
    },

    // Role defines WHAT user can do
    role: {
      type: String,
      enum: ["admin", "editor", "user"],
      default: "user"
    },

    //  Status defines IF user can access CMS
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);
