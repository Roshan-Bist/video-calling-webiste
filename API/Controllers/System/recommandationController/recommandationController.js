const {Visit} = require('../../../Models/SystemModels/recommandationModel/recommandationModel');
const {Recommendation} = require('../../../Models/SystemModels/recommandationModel/recommandationModel');


// When a user visits an Event, create a visit record
const visitEvent = async (userId, itemId) => {
    const visit = new Visit({ userId, eventId });
    await visit.save();
  };

  // Generate recommendations for a user based on their visits
const generateRecommendations = async (userId) => {
    const visitedEventIds = await Visit.find({ userId }).distinct('eventId');
  
    const recommendations = await Visit.aggregate([
      { $match: { userId: { $ne: userId }, eventId: { $in: visitedEventIds } } },
      { $group: { _id: '$eventId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);
  
    const recommendedEventIds = recommendations.map((rec) => rec._id);
  
    const recommendation = new Recommendation({ userId, recommendedEvent: recommendedEventIds });
    await recommendation.save();
  
    return recommendedEventIds;
  };
  // Get recommendations for a user
const getRecommendations = async (userId) => {
    const recommendation = await Recommendation.findOne({ userId }).populate('recommendedEvents');
    return recommendation.recommendedItems;
  };

  module.exports = {getRecommendations,generateRecommendations,visitEvent}