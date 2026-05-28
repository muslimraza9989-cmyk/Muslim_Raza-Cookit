const express = require('express');
const User = require('../models/User');
const { authRequired } = require('../middleware/auth');
const { adminRequired } = require('../middleware/admin');

const router = express.Router();

const Recipe = require('../models/Recipe');
const bcrypt = require('bcrypt');

// Create a new user (admin only)
router.post('/users', authRequired, adminRequired, async (req, res) => {
  try {
    const { name, email, password, isAdmin } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const saltRounds = 10;
    const hashed = await bcrypt.hash(password, saltRounds);

    const user = await User.create({
      name,
      email,
      password: hashed,
      isAdmin: !!isAdmin
    });

    const obj = user.toObject();
    delete obj.password;
    return res.status(201).json(obj);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Failed to create user' });
  }
});


// List users (admin only)
router.get('/users', authRequired, adminRequired, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const skip = (page - 1) * limit;

    let query = {};
    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ]
      };
    }

    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await User.countDocuments(query);

    return res.json({
      users,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      totalUsers: total
    });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch users' });
  }
});

// Get a specific user
router.get('/users/:id', authRequired, adminRequired, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.json(user);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch user' });
  }
});

// Update a user (admin can toggle isAdmin or update name/email)
router.put('/users/:id', authRequired, adminRequired, async (req, res) => {
  try {
    const { name, email, isAdmin } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (typeof name === 'string') user.name = name;
    if (typeof email === 'string') user.email = email;
    if (typeof isAdmin === 'boolean') user.isAdmin = isAdmin;

    await user.save();
    const obj = user.toObject();
    delete obj.password;
    return res.json(obj);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update user' });
  }
});

// Delete a user
router.delete('/users/:id', authRequired, adminRequired, async (req, res) => {
  try {
    if (req.user.id === req.params.id) {
      return res.status(400).json({ message: 'Cannot delete your own admin account' });
    }
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    await user.deleteOne();
    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ message: 'Failed to delete user' });
  }
});

// List recipes (admin only)
router.get('/recipes', authRequired, adminRequired, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const skip = (page - 1) * limit;

    let query = {};
    if (search) {
      query = { title: { $regex: search, $options: 'i' } };
    }

    const recipes = await Recipe.find(query)
      .populate('ownerUserId', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Recipe.countDocuments(query);

    return res.json({
      recipes,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      totalRecipes: total
    });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch recipes' });
  }
});

// Delete a recipe
router.delete('/recipes/:id', authRequired, adminRequired, async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    await recipe.deleteOne();
    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ message: 'Failed to delete recipe' });
  }
});

module.exports = router;

