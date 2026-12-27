
const jwt = require('jsonwebtoken');

const adminAuth = (req, res, next) => {
  try {
    const token = req.cookies?.adminToken;

    // No cookie = no access
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Please login first'
      });
    }

    // Verify JWT
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Admin check
    if (decoded.admin !== true) {
      return res.status(403).json({
        success: false,
        message: 'Admin access denied'
      });
    }

    req.admin = decoded;
    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token'
    });
  }
};

module.exports = adminAuth;
