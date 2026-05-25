const mongoose = require('mongoose');

const subscriberSchema = new mongoose.Schema({
  organizerid: {
    type: mongoose.Types.ObjectId,
    ref: 'Organizer',
    required: true
  },
  plan: {
    type: mongoose.Types.ObjectId,
    ref: 'Subscription',
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  emailLimit: {
    type: Number,
    required: true
  },
  eventLimit: {
    type: Number,
    required: true
  },
  currentEmailCount: {
    type: Number,
    default: 0
  },
  currentEventCount: {
    type: Number,
    default: 0
  },
  startDate: {
    type: Date,
    default: Date.now
  },
  endDate: {
    type: Date,
    required: true
  },
  Status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  }
});




const subscriptionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  plans: [{
    name: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    maxEmails: {
      type: Number,
      required: true
    },
    maxEvents: {
      type: Number,
      required: true
    },
    price: {
      type: Number,
      required: true
    }
  }]
});

const Subscription = mongoose.model('Subscription', subscriptionSchema);
const Subscriber = mongoose.model('Subscriber',subscriberSchema);
module.exports ={Subscriber,Subscription};