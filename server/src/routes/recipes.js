const express = require('express');
const { body, validationResult } = require('express-validator');
const Recipe = require('../models/Recipe');
const { authRequired } = require('../middleware/auth');

const router = express.Router();

function sendValidationErrors(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  return null;
}

router.get('/', async (req, res) => {
  const { q, cuisine, ingredient } = req.query;
  const filter = {};
  if (q) filter.title = { $regex: q, $options: 'i' };
  if (cuisine) filter.cuisine = { $regex: cuisine, $options: 'i' };
  if (ingredient) filter.ingredients = { $elemMatch: { $regex: ingredient, $options: 'i' } };
  const recipes = await Recipe.find(filter).sort({ createdAt: -1 }).limit(50);
  res.json(recipes);
});

// Return recipes owned by the authenticated user
router.get('/mine', authRequired, async (req, res) => {
  try {
    const recipes = await Recipe.find({ ownerUserId: req.user.id }).sort({ createdAt: -1 });
    return res.json(recipes);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch user recipes' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    // Check if ID is a valid MongoDB ObjectId format
    const mongoose = require('mongoose');
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Recipe not found' });
    }
    
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    return res.json(recipe);
  } catch (error) {
    return res.status(500).json({ message: 'Error fetching recipe', error: error.message });
  }
});

router.post(
  '/',
  authRequired,
  [
    body('title').isLength({ min: 2 }).withMessage('Title required'),
    body('ingredients').isArray({ min: 1 }).withMessage('Ingredients required'),
    body('steps').isArray({ min: 1 }).withMessage('Steps required'),
  ],
  async (req, res) => {
    const validationRes = sendValidationErrors(req, res);
    if (validationRes) return;
    const { title, ingredients, steps, imageURL, cuisine, tags, externalId } = req.body;
    const recipe = await Recipe.create({
      title,
      ingredients,
      steps,
      imageURL: imageURL || '',
      cuisine: cuisine || '',
      tags: tags || [],
      ownerUserId: req.user.id,
      externalId: externalId || '',
    });
    res.status(201).json(recipe);
  }
);

router.put(
  '/:id',
  authRequired,
  [body('title').optional().isLength({ min: 2 })],
  async (req, res) => {
    const validationRes = sendValidationErrors(req, res);
    if (validationRes) return;
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    if (recipe.ownerUserId?.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    Object.assign(recipe, req.body);
    await recipe.save();
    res.json(recipe);
  }
);

router.delete('/:id', authRequired, async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);
  if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
  if (recipe.ownerUserId?.toString() !== req.user.id) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  await recipe.deleteOne();
  res.status(204).send();
});

module.exports = router;


