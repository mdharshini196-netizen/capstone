const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

// Allows the request only if it carries a valid admin JWT
module.exports = async function protectAdmin(req, res, next) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorized: token missing' });
  }
  try {
    const decoded = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.id);
    if (!admin) return res.status(401).json({ message: 'Admin no longer exists' });
    if (admin.role !== 'admin') return res.status(403).json({ message: 'Admin access only' });
    req.admin = admin;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};
