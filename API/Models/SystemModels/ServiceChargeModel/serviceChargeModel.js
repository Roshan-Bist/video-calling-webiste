const mongoose = require('mongoose');

const ServiceChargeSchema = new mongoose.Schema({
name:{
    type: String,
    required: true
},
ChargeAmountPercentage:{
    type: Number,
    required: true
},
})
const ServiceCharge = mongoose.model('ServiceCharge',ServiceChargeSchema);

module.exports = ServiceCharge;