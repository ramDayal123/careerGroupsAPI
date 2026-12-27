
const jwt = require('jsonwebtoken');

const adminAuth = (req, res, next) => {

  try {

    const token = req.cookies?.adminToken;

    if (!token) {

      return res.status(401).json({
        success: false,
        message: 'Authentication required'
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

    req.admin = decoded;

    next();

  } catch (error) {

    return res.status(401).json({
      success: false,
      message: 'Invalid or expired session'
    });

  }

};

module.exports = adminAuth;
