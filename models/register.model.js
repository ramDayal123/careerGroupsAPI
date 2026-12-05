
const mongoose = require("mongoose");

const registerSchema = new mongoose.Schema(
  {
    emailid: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    admin: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

const Admin = mongoose.model("Admin", registerSchema);

module.exports = Admin;
