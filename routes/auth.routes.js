
const express = require('express');
const router = express.Router();

const adminAuth = require('../middleware/admin-auth');

// ==============================
// VERIFY ADMIN
// ==============================

router.get('/admin/verify', adminAuth, (req, res) => {

  return res.status(200).json({

    success: true,
    message: 'Admin authenticated'

  });

});


// ==============================
// ADMIN LOGOUT
// ==============================

router.post('/admin/logout', (req, res) => {

  res.clearCookie('adminToken', {

    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    domain: '.careergroups.in',
    path: '/'

  });

  return res.status(200).json({

    success: true,
    message: 'Logout successful'

  });

});

module.exports = router;
