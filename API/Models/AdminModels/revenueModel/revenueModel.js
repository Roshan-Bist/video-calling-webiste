// Import necessary modules and dependencies
const Mongoose = require('mongoose');

// Define the revenue-report schema
const revenueReportSchema = new Mongoose.Schema({
  orderId: {
    type: Mongoose.Types.ObjectId,
    required: [true , "Order ID is missing"]  
  },
  customerName: {
    type: String,
    required: [true, "Customer name is missing"]
  },
  eventName: {
    type: String,
    required: [true, "Event name is missing"]
  },
  quantity: {
    type: Number,
    required: [true, "Quantity is missing"]
  },
  paymentGateway: {
    type: String,
    required: [true, "Payment gateway is missing"]
  },
  amount: {
    type: Number,
      required: [true, "Amount is missing"]
  },
  tax: {
    type: Number,
      required: [true, "Tax is missing"]
  
  },
  organizerCommission: {
    type: Number,
      required: [true, "Organizer commission is missing"]
  
  },
  adminRevenue: {
    type: Number,
      required: [true, "Admin revenue is missing"]
  
  },
  initiatedDate: {
    type: Date,
    required:[true , "Date is missing"],
    default: Date.now
  }
});

module.exports=Mongoose.model("revenue-model",revenueReportSchema);