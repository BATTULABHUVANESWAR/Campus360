
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const getAdminEmails = () => {
  return (process.env.ADMIN_EMAILS || '')
    .split(',')
    .map(email => email.trim().toLowerCase())
    .filter(Boolean);
};

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Please login first.'
      });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId);

    if (!user) {
      return res.status(401).json({
        message: 'Account not found.'
      });
    }

    const isAuthorizedAdmin = getAdminEmails().includes(
      user.email.toLowerCase()
    );

    if (isAuthorizedAdmin && user.role !== 'Admin') {
      user.role = 'Admin';
      await user.save();
    } else if (!isAuthorizedAdmin && user.role === 'Admin') {
      user.role = 'Student';
      await user.save();
    }

    req.user = {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role
    };

    next();

  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token.'
    });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: 'You do not have permission.'
      });
    }

    next();
  };
};

module.exports = { protect, authorize };
