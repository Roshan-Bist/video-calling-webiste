const Mongoose = require('mongoose');

const customerSchema = new Mongoose.Schema({
  customerName: {
    type: String,
    required: [true, 'Customer name must be present']
  },
  customerId: {
    type: Mongoose.Types.ObjectId,
    required: [true, 'Customer name must be present']
  },
  email: {
    type: String,
    required: [true, 'Email must be present']
  },
  ticketsPurchased: {
    type: Number,
    required: [true, 'Total tickets purchased must be present']
  },
  eventOrganizer: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: 'Organizer-model'
  },
  problem:{
    type: String,
    required:[true,'problem should be mentioned']
  },
  registeredDate: {
    type: Date, 
    default: Date.now,
    required: true
  }
});
 
module.exports = Mongoose.model('Customer-Report', customerSchema);

