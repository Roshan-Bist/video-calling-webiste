// Import necessary modules and dependencies
const mongoose = require('mongoose');

// Define the revenue-report schema
const revenueReportSchema = new mongoose.Schema({
  orderId: {
    type: String,
    required: true
  },
  customerName: {
    type: String,
    required: true
  },
  eventName: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  paymentGateway: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  tax: {
    type: Number,
    required: true
  },
  organizerCommission: {
    type: Number,
    required: true
  },
  adminRevenue: {
    type: Number,
    required: true
  },
  initiatedDate: {
    type: Date,
    default: Date.now
  }
});

// Define the revenue-report model
const RevenueReport = mongoose.model('RevenueReport', revenueReportSchema);

// Define the revenue-report controller
const revenueReportController = {
  // Get all revenue reports
  getAllRevenueReports: async (req, res) => {
    try {
      const revenueReports = await RevenueReport.find();
      res.status(200).json(revenueReports);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  // Create a new revenue report
  createRevenueReport: async (req, res) => {
    const revenueReport = new RevenueReport({
      orderId: req.body.orderId,
      customerName: req.body.customerName,
      eventName: req.body.eventName,
      quantity: req.body.quantity,
      paymentGateway: req.body.paymentGateway,
      amount: req.body.amount,
      tax: req.body.tax,
      organizerCommission: req.body.organizerCommission,
      adminRevenue: req.body.adminRevenue,
      initiatedDate: req.body.initiatedDate
    });

    try {
      const newRevenueReport = await revenueReport.save();
      res.status(201).json(newRevenueReport);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
};

// Export the revenue-report model and controller
module.exports = {
  RevenueReport,
  revenueReportController
};
