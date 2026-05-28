const express = require('express');
const axios = require('axios');

const router = express.Router();

router.get('/recipes', async (req, res) => {
  const q = req.query.q || '';
  if (!q) return res.json([]);

  const apiKey = process.env.SPOONACULAR_API_KEY;
  if (!apiKey || apiKey.trim() === '') {
    return res.status(400).json({ 
      message: 'Spoonacular API key is not configured. Please set SPOONACULAR_API_KEY in your environment variables.' 
    });
  }

  // Get pagination parameters
  const number = parseInt(req.query.number) || 24; // Default to 24 recipes
  const offset = parseInt(req.query.offset) || 0; // For pagination

  const url = `https://api.spoonacular.com/recipes/complexSearch`;
  try {
    const { data } = await axios.get(url, {
      params: {
        query: q,
        number: Math.min(number, 100), // Spoonacular API max is 100 per request
        offset: offset,
        addRecipeInformation: true,
        apiKey,
      },
    });
    const results = (data.results || []).map((r) => ({
      title: r.title,
      imageURL: r.image,
      ingredients: (r.extendedIngredients || []).map((i) => ({
        name: i.name || '',
        original: i.original || i.name || '',
        amount: i.amount || null,
        unit: i.unit || '',
      })),
      sourceUrl: r.sourceUrl,
      externalId: String(r.id),
      cuisine: r.cuisines?.[0] || '',
      readyInMinutes: r.readyInMinutes || null,
      servings: r.servings || null,
    }));
    
    // Return results with pagination info
    res.json({
      results: results,
      totalResults: data.totalResults || results.length,
      number: results.length,
      offset: offset,
      hasMore: data.totalResults > offset + results.length
    });
  } catch (err) {
    const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch external recipes';
    res.status(500).json({ message: errorMessage });
  }
});

router.get('/recipes/:id', async (req, res) => {
  const recipeId = req.params.id;
  if (!recipeId) {
    return res.status(400).json({ message: 'Recipe ID is required' });
  }

  const apiKey = process.env.SPOONACULAR_API_KEY;
  if (!apiKey || apiKey.trim() === '') {
    return res.status(400).json({ 
      message: 'Spoonacular API key is not configured. Please set SPOONACULAR_API_KEY in your environment variables.' 
    });
  }

  try {
    const url = `https://api.spoonacular.com/recipes/${recipeId}/information`;
    const { data } = await axios.get(url, {
      params: {
        apiKey,
        includeNutrition: true,
      },
    });

    // Extract comprehensive nutrition data
    const nutrition = data.nutrition?.nutrients || [];
    const getNutrient = (name) => {
      const nutrient = nutrition.find(n => n.name === name);
      return nutrient ? Math.round(nutrient.amount) : null;
    };

    const servings = data.servings || null;
    const readyInMinutes = data.readyInMinutes || null;

    // Map Spoonacular recipe to our format
    const recipe = {
      title: data.title,
      imageURL: data.image,
      ingredients: (data.extendedIngredients || []).map((i) => ({
        name: i.name || '',
        original: i.original || i.name || '',
        amount: i.amount || null,
        unit: i.unit || '',
        image: i.image || null,
      })),
      steps: (data.analyzedInstructions?.[0]?.steps || []).map((step) => step.step || ''),
      sourceUrl: data.sourceUrl || data.spoonacularSourceUrl || '',
      externalId: String(data.id),
      cuisine: data.cuisines?.[0] || '',
      tags: data.dishTypes || [],
      servings: servings,
      readyInMinutes: readyInMinutes,
      // Comprehensive nutrition data
      nutrition: {
        calories: getNutrient('Calories'),
        protein: getNutrient('Protein'),
        carbs: getNutrient('Carbohydrates'),
        fat: getNutrient('Fat'),
        fiber: getNutrient('Fiber'),
        sugar: getNutrient('Sugar'),
        sodium: getNutrient('Sodium'),
        cholesterol: getNutrient('Cholesterol'),
        saturatedFat: getNutrient('Saturated Fat'),
        // Additional nutrients
        calcium: getNutrient('Calcium'),
        iron: getNutrient('Iron'),
        vitaminA: getNutrient('Vitamin A'),
        vitaminC: getNutrient('Vitamin C'),
      },
    };

    res.json(recipe);
  } catch (err) {
    if (err.response?.status === 404) {
      return res.status(404).json({ message: 'External recipe not found' });
    }
    const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch external recipe';
    res.status(500).json({ message: errorMessage });
  }
});

module.exports = router;


