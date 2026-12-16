
const express = require("express");
const jwt = require("jsonwebtoken");
const Admin = require("../models/register.model");

const router = express.Router();

// VERIFY ADMIN LOGIN
router.get("/verify", async (req, res) => {
  try {
    const token = req.cookies?.adminToken;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Admin login required"
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        success: false,
        message: "JWT_SECRET is missing"
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Verify admin using email
    const admin = await Admin.findOne({
      email: decoded.email
    });

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Admin account not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Admin authenticated"
    });

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
});

module.exports = router;
