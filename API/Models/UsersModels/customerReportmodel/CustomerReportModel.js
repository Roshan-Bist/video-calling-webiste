const mongoose = require('mongoose');

const CustomerReportSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: true
  },
  customerId:{
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phoneNumber: {
    type: String,
    required: true
  },
  totalTicketsPurchased: {
    type: Number,
    required: true
  },
  registeredDate: {
    type: Date, 
    default: Date.now,
    required: true
  },
  problem:{
    type: String,
    required: true,
  }
});

module.exports = mongoose.model('CustomerReport', CustomerReportSchema);
