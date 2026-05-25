const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  eventid: {
    type: mongoose.Types.ObjectId,
    required: true
  },
  eventName:{
    type: String,
    required: true
  },
  organizerid: {
    type: mongoose.Types.ObjectId,
    required: true
  },
  eventPlace: {
    type: String,
    required: true
  },
  customerName: {
    type: String,
    required: true
  },
  customerEmail: {
    type: String,
    required: true
  },
  ticketName: {
    type: String,
    required: true
  },
  numberOfTicket:{
    type: Number,
    required: true
  },
  tickets:[],
  price: {
    type: Number,
    required: true
  },
  paymentMethod: {
    type: String,
    enum:['STRIPE','KHALTI'],
    required: true
  },
  tokenNumber: {
    type: String
  },
  subtotal: {
    type: Number,
    required: true
  },
  couponDiscount: {
    type: Number,
    default: 0
  },
  transcationId:{
    type:String
  },
  tax: {
    type: Number,
    required: true
  },
  serviceCharge: {
    type: Number,
    required: true
  },
  total: {
    type: Number,
    required: true
  },
  Status:{
    type: String,
    enum: ['pending','completed'],
    default: 'pending'
  }
});

module.exports = mongoose.model('Invoice', invoiceSchema);
