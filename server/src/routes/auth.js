const express = require('express');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

function sendValidationErrors(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  return null;
}

router.post(
  '/register',
  [
    body('name').isLength({ min: 2 }).withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password min 6 chars'),
  ],
  async (req, res) => {
    const validationRes = sendValidationErrors(req, res);
    if (validationRes) return;

    try {
      const { name, email, password, adminSecret } = req.body;
      const existing = await User.findOne({ email });
      if (existing) {
        return res.status(400).json({ message: 'Email already registered' });
      }
      const saltRounds = 10;
      const hashed = await bcrypt.hash(password, saltRounds);
      // Allow creating an admin user only when a valid ADMIN_SIGNUP_SECRET is provided
      const makeAdmin = process.env.ADMIN_SIGNUP_SECRET && adminSecret && adminSecret === process.env.ADMIN_SIGNUP_SECRET;
      const user = await User.create({ name, email, password: hashed, isAdmin: !!makeAdmin });
  return res.status(201).json({ id: user._id, name: user.name, email: user.email, isAdmin: !!user.isAdmin });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Registration error:', err);
      return res.status(500).json({ message: 'Failed to register user' });
    }
  }
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password required'),
  ],
  async (req, res) => {
    const validationRes = sendValidationErrors(req, res);
    if (validationRes) return;

    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ message: 'Invalid credentials' });
      }
      const ok = await bcrypt.compare(password, user.password);
      if (!ok) {
        return res.status(400).json({ message: 'Invalid credentials' });
      }
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
      // HttpOnly cookie for better security
      res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });
  return res.json({ id: user._id, name: user.name, email: user.email, isAdmin: !!user.isAdmin });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Login error:', err);
      return res.status(500).json({ message: 'Failed to login' });
    }
  }
);

// Get current user
router.get('/me', async (req, res) => {
  try {
    const token = req.cookies?.token;
    if (!token) {
      return res.status(401).json({ message: 'Not authenticated' });
    }
    
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const user = await User.findById(decoded.id).select('-password');
    
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }
    
  return res.json({ id: user._id, name: user.name, email: user.email, isAdmin: !!user.isAdmin });
  } catch (error) {
    return res.status(401).json({ message: 'Not authenticated' });
  }
});

// Logout
router.post('/logout', (req, res) => {
  res.clearCookie('token');
  return res.json({ message: 'Logged out successfully' });
});

module.exports = router;


