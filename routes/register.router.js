
const express = require("express");
const router = express.Router();

const bcrypt = require("bcrypt");
const Admin = require("../models/register.model");

// ADMIN REGISTRATION API
router.post("/register", async (req, res) => {
  try {
    const { key, emailid, password, admin } = req.body;

    // Check required fields
    if (!key || !emailid || !password) {
      return res.status(400).json({
        success: false,
        message: "Key, Email ID and Password are required"
      });
    }

    // Check registration key
    if (key !== process.env.ADMIN_REGISTER_KEY) {
      return res.status(401).json({
        success: false,
        message: "Invalid registration key"
      });
      
    }

    // Check existing admin
    const existingAdmin = await Admin.findOne({
      emailid: emailid.toLowerCase().trim()
    });

    if (existingAdmin) {
      return res.status(409).json({
        success: false,
        message: "Admin already registered"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new admin
    const newAdmin = new Admin({
      emailid,
      password: hashedPassword,
      admin: admin === undefined ? true : admin
    });

    await newAdmin.save();

    return res.status(201).json({
      success: true,
      message: "Admin registered successfully",
      data: {
        id: newAdmin._id,
        emailid: newAdmin.emailid,
        admin: newAdmin.admin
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
