const express = require('express');
const User = require('../models/User');
const Recipe = require('../models/Recipe');
const { authRequired } = require('../middleware/auth');

const router = express.Router();

// Get user's favorites
router.get('/', authRequired, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Separate MongoDB ObjectIds from external IDs
    const mongoIds = user.favorites.filter(fav => {
      const idStr = fav.toString();
      return /^[0-9a-fA-F]{24}$/.test(idStr);
    });
    
    const externalIds = user.favorites.filter(fav => {
      const idStr = fav.toString();
      return !/^[0-9a-fA-F]{24}$/.test(idStr);
    });
    
    // Populate saved recipes
    const savedRecipes = await Recipe.find({ _id: { $in: mongoIds } });
    
    // Return both saved recipes and external IDs
    const favorites = [
      ...savedRecipes,
      ...externalIds.map(id => ({ externalId: id.toString() }))
    ];
    
    res.json(favorites);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching favorites', error: error.message });
  }
});

// Add recipe to favorites
router.post('/:recipeId', authRequired, async (req, res) => {
  try {
    const { recipeId } = req.params;
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if recipe exists (for saved recipes) or if it's an external recipe
    // For external recipes, we'll save them to the database first
    let recipe;
    const isMongoId = /^[0-9a-fA-F]{24}$/.test(recipeId);
    
    if (isMongoId) {
      recipe = await Recipe.findById(recipeId);
      if (!recipe) {
        return res.status(404).json({ message: 'Recipe not found' });
      }
    } else {
      // External recipe - check if already saved, if not, create a reference
      // For now, we'll just store the externalId in favorites
      // In a real app, you might want to save external recipes to the database
      if (user.favorites.includes(recipeId)) {
        return res.status(400).json({ message: 'Recipe already in favorites' });
      }
      user.favorites.push(recipeId);
      await user.save();
      return res.json({ message: 'Recipe added to favorites', favorites: user.favorites });
    }

    // Check if already in favorites
    if (user.favorites.includes(recipe._id)) {
      return res.status(400).json({ message: 'Recipe already in favorites' });
    }

    user.favorites.push(recipe._id);
    await user.save();
    res.json({ message: 'Recipe added to favorites', favorites: user.favorites });
  } catch (error) {
    res.status(500).json({ message: 'Error adding to favorites', error: error.message });
  }
});

// Remove recipe from favorites
router.delete('/:recipeId', authRequired, async (req, res) => {
  try {
    const { recipeId } = req.params;
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Remove from favorites (works for both MongoDB IDs and external IDs)
    user.favorites = user.favorites.filter(
      fav => fav.toString() !== recipeId && fav !== recipeId
    );
    await user.save();
    res.json({ message: 'Recipe removed from favorites', favorites: user.favorites });
  } catch (error) {
    res.status(500).json({ message: 'Error removing from favorites', error: error.message });
  }
});

// Check if recipe is favorited
router.get('/check/:recipeId', authRequired, async (req, res) => {
  try {
    const { recipeId } = req.params;
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const isFavorited = user.favorites.some(
      fav => fav.toString() === recipeId || fav === recipeId
    );
    res.json({ isFavorited });
  } catch (error) {
    res.status(500).json({ message: 'Error checking favorite status', error: error.message });
  }
});

module.exports = router;

