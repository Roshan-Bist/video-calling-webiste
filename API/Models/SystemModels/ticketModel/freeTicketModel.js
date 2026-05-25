const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  ticketName: {
    type: String,
    required: true
  }, 
  eventId:{
    type: mongoose.Types.ObjectId,
    required: true
  },
  organizerId:{
    type: mongoose.Types.ObjectId,
    required: true,
  },
  ticketStartDate:{
    type: Date,
    required: true
  },
  ticketEndDate:{
    type: Date
  },
  ticketNumber: {
    type: Number,
    required: true
  },
  price:{
    type:Number,
    required:true
  },
  description: {
    type: String,
    required:true
  },
  ticketSold:{
    type: Number,
    default: 0
  }
},{ timestamps: true });

const FreeTicket = mongoose.model('FreeTicket', ticketSchema);

module.exports = FreeTicket;
