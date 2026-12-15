
const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

// VERIFY ADMIN LOGIN - POST
router.post("/verify", (req, res) => {
  try {
    const token = req.cookies?.adminToken;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Admin token not found"
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    if (decoded.admin !== true) {
      return res.status(403).json({
        success: false,
        message: "Admin access denied"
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
      message: error.message
    });
  }
});

module.exports = router;
