const mongoose = require('mongoose');


const TermsAndConditionsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  Terms: {
    type: String,
  },
  Conditons:{
    type: String,
  }
},{timestamps : true});

module.exports = mongoose.model('TERMS AND CONDITIONS', TermsAndConditionsSchema);
