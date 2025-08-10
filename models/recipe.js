const mongoose = require('mongoose'); // Imports Mongoose Library to define schemas and connect to MongoDB
const { Schema, model } = mongoose; // For shorter code

const recipeSchema = new Schema({ 
  title: {
    type: String,
    required: [true, 'Title is required']
  },
  description: {
    type: String
  },
  ingredients: {
    type: [String], // Array of Strings i.e. ['eggs', 'flour']
    required: [true, 'Ingredients are required'],
    validate: {  // Ensures the array is an array and it contains at least 1 ingredient. It prevents non-array values
      validator: arr => Array.isArray(arr) && arr.length > 0,
      message: 'There must be at least one ingredient'
    }
  },
  instructions: {
    type: String,
    required: [true, 'Instructions are required']
  },
  prepTimeInMinutes: {
    type: Number,
    min: [1, 'prepTimeInMinutes must be a positive number']
  },
  createdAt: {
    type: Date,
    default: Date.now // Mongoose will call Date.now() when the document is created
  }
});

// Creates a Mongoose model named 'Recipe' from recipeSchema
module.exports = model('Recipe', recipeSchema);
