// models/Ad.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const adSchema = new Schema({
  organizerId: {
    type: Schema.Types.ObjectId,
    ref: 'Organizer',
    required: true
  },
  campaignName: {
    type: String,
    required: true
  },
  campaignDescription: {
    type: String,
    required: true
  },
  campaignPrice: {
    type: Number,
    required: true
  },
  viewsLimit: {
    type: Number,
    required: true
  },
  viewsServed: {
    type: Number,
    default: 0
  },
  eventImage: {
    type: String
  },
  eventTitle: {
    type: String,
    required: true
  },
  eventLocation: {
    type: String,
    required: true
  },
  ticketPrice: {
    type: Number,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Ad', adSchema);