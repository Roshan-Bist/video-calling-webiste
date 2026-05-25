const mongoose = require('mongoose');

// Define the favorite event schema
const favoriteSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
  eventId: [{
    type: mongoose.Types.ObjectId,
    required: true,
  }],
});

// Create the favorite model
const Favorite = mongoose.model('Favorite', favoriteSchema);

// Export the model
module.exports = Favorite;