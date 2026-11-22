const express = require('express');
const mongoose = require('mongoose');
const Admin = require('../../models/auth/login.model');
const LoginHistory = require('../../models/auth/login-history.model');

const router = express.Router();

router.post('/login', async (req, res) => {
  const { emailid, password } = req.body;

  if (typeof emailid !== 'string' || typeof password !== 'string' || !emailid.trim() || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required'
    });
  }

  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: 'MongoDB is not connected'
    });
  }

  try {
    const admin = await Admin.findOne({ emailid: emailid.trim().toLowerCase() }).select('+password');

    if (!admin || !(await admin.comparePassword(password))) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const loginAt = new Date();
    await LoginHistory.create({
      adminId: admin._id,
      loginAt
    });

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        emailid: admin.emailid,
        role: admin.role,
        loginAt
      }
    });
  } catch (error) {
    console.error('LOGIN ERROR:', error);
    return res.status(500).json({
      success: false,
      message: 'Login failed'
    });
  }
});

module.exports = router;