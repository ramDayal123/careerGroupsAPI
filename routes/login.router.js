
const express = require("express");
const router = express.Router();

const bcrypt = require("bcrypt");
const Admin = require("../models/register.model");

// ADMIN LOGIN API
router.post("/login", async (req, res) => {
  try {
    const { emailid, password } = req.body;

    // Check required fields
    if (!emailid || !password) {
      return res.status(400).json({
        success: false,
        message: "Email ID and Password are required"
      });
    }

    // Find admin by email
    const adminData = await Admin.findOne({
      emailid: emailid.toLowerCase().trim()
    });

    if (!adminData) {
      return res.status(401).json({
        success: false,
        message: "Invalid Email ID or Password"
      });
    }

    // Check admin status
    if (adminData.admin !== true) {
      return res.status(403).json({
        success: false,
        message: "Admin access denied"
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(
      password,
      adminData.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Email ID or Password"
      });
    }

    // Login successful
    return res.status(200).json({
      success: true,
      message: "Admin login successful",
      data: {
        id: adminData._id,
        emailid: adminData.emailid,
        admin: adminData.admin
      }
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
