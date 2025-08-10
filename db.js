const mongoose = require('mongoose');
require('dotenv').config(); // Loads environment variables

// Connect to MongoDB database
mongoose.connect(process.env.MONGO_URI)
.then(() => { // Runs this if connection is successful
    console.log('MongoDB connected successfully!');
})
.catch((err) => { // Runs this if connection is NOT successful. There's an error
    console.error('MongoDB connection error', err);
});