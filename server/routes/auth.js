const express = require('express');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const protectAdmin = require('../middleware/auth');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();

// POST /api/auth/login  { email, password }
router.post(
  '/login',
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    const admin = await Admin.findOne({ email: String(email).toLowerCase() }).select('+password');
    if (!admin || !(await admin.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const token = jwt.sign({ id: admin._id, role: admin.role }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d',
    });
    res.json({ token, admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role } });
  })
);

// GET /api/auth/me  (checks that a stored token is still valid)
router.get('/me', protectAdmin, (req, res) => {
  const { _id, name, email, role } = req.admin;
  res.json({ admin: { id: _id, name, email, role } });
});

module.exports = router;
