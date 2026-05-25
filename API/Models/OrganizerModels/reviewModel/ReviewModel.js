const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: true,
  },
  image:{
    type: String,
    trim: true,
    required: true,
  },
  eventName: {
    type: String,
    required: true,
  },
  eventId:{
    type: mongoose.Types.ObjectId,
    required: true
  },
  organizerId:{
    type:mongoose.Types.ObjectId,
    required: true
  },
  message: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
});

module.exports = mongoose.model('Review', reviewSchema);
