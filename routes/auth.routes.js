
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

    if (decoded.admin !== true || !decoded.sub) {
      return res.status(403).json({
        success: false,
        message: "Admin access denied"
      });
    }

    // Verify admin still exists and is active
    const admin = await Admin.findById(decoded.sub);

    if (!admin || admin.admin !== true) {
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
