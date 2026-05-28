const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    ingredients: [{ type: mongoose.Schema.Types.Mixed }], // Can be string or object with amount/unit
    steps: [{ type: String }],
    imageURL: { type: String, default: '' },
    cuisine: { type: String, trim: true, default: '' },
    tags: [{ type: String, trim: true }],
    ownerUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    externalId: { type: String, default: '' },
    servings: { type: Number, default: null },
    readyInMinutes: { type: Number, default: null },
    nutrition: {
      calories: { type: Number, default: null },
      protein: { type: Number, default: null },
      carbs: { type: Number, default: null },
      fat: { type: Number, default: null },
      fiber: { type: Number, default: null },
      sugar: { type: Number, default: null },
      sodium: { type: Number, default: null },
      cholesterol: { type: Number, default: null },
      saturatedFat: { type: Number, default: null },
      calcium: { type: Number, default: null },
      iron: { type: Number, default: null },
      vitaminA: { type: Number, default: null },
      vitaminC: { type: Number, default: null },
    },
  },
  { timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } }
);

module.exports = mongoose.model('Recipe', recipeSchema);


