const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  TicketName: {
    type: String,
    required: true
  },
  TicketQuantity: {
    type: Number,
    required: true
  },
  organizerId:{
    type: mongoose.Types.ObjectId,
    required: true,
  },
  EventId:{
    type: mongoose.Types.ObjectId,
    required: true
  },
  EventLocation:{
    type: String,
    required: true
  },
  EventDate:{
    type: String,
    required: true
  }, 
  Price: {
    type: Number,
    required: true
  },  
  MaximumTicketPerOrder: {
    type: Number,
    required: true
  },
  StartTime: {
    type: String,
    required: true
  },
  EndTime: {
    type: String,
  },
  Description: {
    type: String,
    required: true
  },
  TicketSold:{
    type: Number,
    default: 0
  },
  service:{
    type: mongoose.Types.ObjectId,
    required: true
  },
  Status: {
    type: String,
    enum: ['inactive', 'active'],
    default: 'active'
  }
},{ timestamps: true });

const Ticket = mongoose.model('PaidTicket', ticketSchema);

module.exports = Ticket;
