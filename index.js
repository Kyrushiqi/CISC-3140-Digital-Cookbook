// This file is used to run database operations.
// Import database connection and Recipe model here.

const mongoose = require('mongoose'); // Imports database connection and data modeling
require('dotenv').config();           // Loads environment variables from .env so process.env.MONGO_URI is available

const Recipe = require('./models/recipe'); // Imports Recipe model

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log('MongoDB connected successfully!');
  run(); // Run CRUD operations after connection
})
.catch((err) => {
  console.error('MongoDB connection error:', err);
});

// Create a new recipe
async function createRecipe() {
  try {
    const recipe = new Recipe({ // Creates a new Recipe object
      title: "Classic Tomato Soup",
      description: "A simple and delicious homemade tomato soup.",
      ingredients: ["Tomatoes", "Onion", "Garlic", "Vegetable Broth", "Olive Oil"],
      instructions: "1. Sauté onions and garlic. 2. Add tomatoes and broth. 3. Simmer and blend.",
      prepTimeInMinutes: 30
    });
    const savedRecipe = await recipe.save(); // .save() inserts the recipe into MongoDB
    console.log('New Recipe Added:', savedRecipe);
  } catch (err) {
    console.error('Error creating recipe:', err.message);
  }
}

// Find all recipes
async function findAllRecipes() {
  const recipes = await Recipe.find(); // Recipe.find(): Retrieves all documents from the collection
  console.log('All Recipes:', recipes);
}

// Find a recipe by title
async function findRecipeByTitle(title) {
  const recipe = await Recipe.findOne({ title }); // Finds a recipe matching the given title
  console.log(`Recipe Found with title "${title}":`, recipe);
}

// Update recipe description
async function updateRecipeDescription(title, newDescription) {
  const updatedRecipe = await Recipe.findOneAndUpdate(
    { title },
    { description: newDescription },
    { new: true } // return updated document, not the original document
  );
  console.log(`Updated Recipe:`, updatedRecipe);
}

// Delete a recipe
async function deleteRecipe(title) {
  const result = await Recipe.findOneAndDelete({ title });
  if (result) {
    console.log(`Recipe "${title}" deleted successfully.`);
  } else {
    console.log(`Recipe "${title}" not found.`);
  }
}

// Run CRUD operations
async function run() {
  await createRecipe();
  await findAllRecipes();
  await findRecipeByTitle("Classic Tomato Soup");
  await updateRecipeDescription("Classic Tomato Soup", "A cozy comfort soup perfect for cold days.");
  await findRecipeByTitle("Classic Tomato Soup");
  await deleteRecipe("Classic Tomato Soup");
  await findAllRecipes();

  mongoose.connection.close(); // close connection when done
}
