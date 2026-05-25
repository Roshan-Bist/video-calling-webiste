const mongoose = require('mongoose');

const VisitSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'event' },
  timestamp: { type: Date, default: Date.now }
});

const Visit = mongoose.model('Visit', VisitSchema);

const RecommendationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  recommendedItems: [{ type: mongoose.Schema.Types.ObjectId, ref: 'event' }]
});

const Recommendation = mongoose.model('Recommendation', RecommendationSchema);

module.exports = {Visit,Recommendation};
