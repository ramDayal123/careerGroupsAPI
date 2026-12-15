
const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

// VERIFY ADMIN LOGIN
router.get("/verify", (req, res) => {
  try {
    const token = req.cookies?.adminToken;

    // Check cookie
    if (!token) {
      return res.status(401).json({
        success: false,
        step: "COOKIE",
        message: "adminToken cookie not found"
      });
    }

    // Check JWT secret
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        success: false,
        step: "JWT_SECRET",
        message: "JWT_SECRET is missing"
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.admin !== true) {
      return res.status(403).json({
        success: false,
        step: "ADMIN",
        message: "Admin access denied",
        decodedAdmin: decoded.admin
      });
    }

    return res.status(200).json({
      success: true,
      message: "Admin authenticated",
      admin: decoded
    });

  } catch (error) {
    return res.status(401).json({
      success: false,
      step: "JWT",
      message: error.message
    });
  }
});

module.exports = router;
