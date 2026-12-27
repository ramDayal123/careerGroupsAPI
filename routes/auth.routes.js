
const express = require('express');
const router = express.Router();


const adminAuth = require('../middleware/admin-auth')

// ==============================
// VERIFY ADMIN
// ==============================

router.post('/admin/verify', adminAuth, (req, res) => {
debugger
console.log('========== ADMIN VERIFY API ==========');

  console.log('Request URL:', req.originalUrl);
  console.log('Request Method:', req.method);

  console.log('Admin Data:', req.admin);

  console.log('Admin Token:', req.cookies?.adminToken ? 'Token Found' : 'Token Not Found');

  console.log('Admin Verify: SUCCESS');

  return res.status(200).json({

    success: true,
    message: 'Admin authenticated',
    admin: req.admin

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
