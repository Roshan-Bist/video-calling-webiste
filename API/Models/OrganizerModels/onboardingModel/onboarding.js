const mongoose = require('mongoose');

const onboardingExperienceSchema = new mongoose.Schema({
  organizerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organizer',
    required: true
  },
  eventExperience: {
    type: String,
    enum: ['This is my first event', 'I have some experience in hosting events', 'I have a lot of experience in hosting'],
    required: true
  },
  planningTeamSize: {
    type: String,
    enum: ['Just me', 'Few People', 'A team'],
    required: true
  },
  eventCount: {
    type: String,
    enum: ['Just one', 'A few', 'Many', 'Not sure yet'],
    required: true
  }
});

module.exports = mongoose.model('OnboardingExperience', onboardingExperienceSchema);
