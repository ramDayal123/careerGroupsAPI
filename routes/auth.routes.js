const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

// VERIFY ADMIN LOGIN
router.get('/verify', (req, res) => {
  try {
    const token = req.cookies?.adminToken;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Admin not authenticated'
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    if (decoded.admin !== true) {
      return res.status(403).json({
        success: false,
        message: 'Admin access denied'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Admin authenticated'
    });

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired session'
    });
  }
});

module.exports = router;