const mongoose = require('mongoose');

const settlementSchema = new mongoose.Schema({
organizerName: {
    type: String,
    requried: true
},
organizerId:{
    type: mongoose.Types.ObjectId,
    requiured: true
},
eventName:{
    type: String,
    required: true
},
eventId:{
    type: mongoose.Types.ObjectId,
    required: true
},
settlementAmount:{
    type: Number,
    required: true,
    default: 0
},
status:{
    type: String,
    enum:['completed','pending'],
    default: 'pending'
}
},{timestamps: true});

const settlementModel = mongoose.model('settlementReport', settlementSchema);
module.exports = settlementModel;