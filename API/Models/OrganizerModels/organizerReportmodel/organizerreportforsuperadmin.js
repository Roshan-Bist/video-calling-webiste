const mongoose = require('mongoose');

const organizerReportSchema = new mongoose.Schema({
  organizationName: {
    type: String,
    required: true
  },
  organizationId:{
    type: mongoose.Types.ObjectId,
    required: true
  },
  phoneNumber: {
    type: String,
    required: true
  },
  userId:{
    type:mongoose.Types.ObjectId,
    required: false
  },
  registrationDate: {
    type: Date,
    default: Date.now,
    required: true
  },
  problem:{
    type: String,
    required: true
  }
});

module.exports = mongoose.model('OrganizerReport', organizerReportSchema);
